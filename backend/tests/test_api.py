from app.models import ContactRequest


def test_health(client):
    assert client.get("/api/health").json() == {"status": "ok"}


def test_projects_only_published_with_highlights(client):
    data = client.get("/api/projects").json()
    assert [p["code"] for p in data] == ["FP", "SID"]
    assert data[0]["colors"] == ["#0F7C78", "#0B1B33"]
    assert data[0]["highlights"] == ["QR Code"]


def test_projects_filter_by_domain(client):
    data = client.get("/api/projects", params={"domain": "Administration"}).json()
    assert [p["code"] for p in data] == ["SID"]


def test_divisions_flatten_services(client):
    data = client.get("/api/divisions").json()
    assert data[0]["services"] == ["Cloud & DevOps"]


def test_other_content_endpoints(client):
    for path in ("countries", "team", "faq", "documents"):
        r = client.get(f"/api/{path}")
        assert r.status_code == 200 and len(r.json()) == 1, path


def test_contact_request_is_stored(client, db_session):
    r = client.post("/api/contact", json={
        "full_name": "Awa Traoré", "organization": "Ministère", "request_type": "Devis",
        "message": "Nous souhaitons un devis.",
    })
    assert r.status_code == 201
    with db_session() as s:
        saved = s.get(ContactRequest, r.json()["id"])
        assert saved.full_name == "Awa Traoré" and saved.status == "nouveau"


def test_contact_request_rejects_unknown_type(client):
    r = client.post("/api/contact", json={
        "full_name": "Awa", "request_type": "Autre", "message": "Bonjour à vous",
    })
    assert r.status_code == 422


def test_chat_rules(client):
    assert "devis" in client.post("/api/chat", json={"message": "Quel est le prix ?"}).json()["reply"]
    assert "Je n’ai pas" in client.post("/api/chat", json={"message": "météo"}).json()["reply"]
