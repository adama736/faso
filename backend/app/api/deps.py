import secrets

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import get_settings

_bearer = HTTPBearer(auto_error=False)


def require_admin(credentials: HTTPAuthorizationCredentials | None = Depends(_bearer)) -> None:
    """Protège les routes d'administration par le jeton ADMIN_TOKEN (en-tête Authorization: Bearer …)."""
    token = get_settings().admin_token
    if not token:
        raise HTTPException(status.HTTP_503_SERVICE_UNAVAILABLE,
                            "Administration désactivée : définissez la variable ADMIN_TOKEN.")
    if credentials is None or not secrets.compare_digest(credentials.credentials, token):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Jeton d'administration invalide.",
                            headers={"WWW-Authenticate": "Bearer"})
