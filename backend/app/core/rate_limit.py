"""Limiteur de débit en mémoire, par adresse IP (anti-spam simple, une seule instance)."""
import time
from collections import defaultdict, deque
from threading import Lock

from fastapi import HTTPException, Request, status


def client_ip(request: Request) -> str:
    # Derrière le proxy de Render, l'IP du visiteur est la première de X-Forwarded-For.
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "inconnu"


class RateLimiter:
    """Dépendance FastAPI : au plus `limit` requêtes par `window` secondes et par IP."""

    _instances: list["RateLimiter"] = []

    def __init__(self, limit: int, window: float):
        self.limit = limit
        self.window = window
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = Lock()
        RateLimiter._instances.append(self)

    def __call__(self, request: Request) -> None:
        now = time.monotonic()
        key = client_ip(request)
        with self._lock:
            hits = self._hits[key]
            while hits and hits[0] <= now - self.window:
                hits.popleft()
            if len(hits) >= self.limit:
                retry_after = int(hits[0] + self.window - now) + 1
                raise HTTPException(
                    status.HTTP_429_TOO_MANY_REQUESTS,
                    detail="Trop de requêtes, réessayez dans quelques instants.",
                    headers={"Retry-After": str(retry_after)},
                )
            hits.append(now)
            if len(self._hits) > 10_000:  # évite que la mémoire grossisse indéfiniment
                for ip in [ip for ip, h in self._hits.items() if not h]:
                    del self._hits[ip]

    @classmethod
    def reset_all(cls) -> None:
        for limiter in cls._instances:
            with limiter._lock:
                limiter._hits.clear()
