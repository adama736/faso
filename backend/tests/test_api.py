from app.models import ContactRequest

CONTACT = {
    "full_name": "Awa Traoré", "organization": "Ministère", "email": "awa@example.org",
    "request_type": "Projet de digitalisation", "message": "Nous souhaitons un devis.",
}


# ---------- Système ----------

def test_root_points_to_docs(client):
    assert client.get("/").json()["docs"] == "/docs"


def test_health_checks_database(client):
    assert client.get("/api/health").json() == {"status": "ok", "database": "ok"}


# ---------- Contenu ----------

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


# ---------- Contact & assistant ----------

def test_contact_request_is_stored(client, db_session):
    r = client.post("/api/contact", json=CONTACT)
    assert r.status_code == 201
    with db_session() as s:
        saved = s.get(ContactRequest, r.json()["id"])
        assert saved.full_name == "Awa Traoré" and saved.status == "nouveau"


def test_contact_request_rejects_unknown_type(client):
    r = client.post("/api/contact", json={**CONTACT, "request_type": "Autre"})
    assert r.status_code == 422
    # les anciens objets ne sont plus proposés aux visiteurs
    assert client.post("/api/contact", json={**CONTACT, "request_type": "Devis"}).status_code == 422


def test_contact_rejects_bots(client, db_session):
    assert client.post("/api/contact", json={**CONTACT, "website": "http://spam"}).status_code == 422
    assert client.post("/api/contact", json={**CONTACT, "elapsed_ms": 300}).status_code == 422
    r = client.post("/api/contact", json={**CONTACT, "website": "", "elapsed_ms": 15000})
    assert r.status_code == 201
    with db_session() as s:
        assert s.query(ContactRequest).count() == 1


def test_appointment_request_with_date_and_phone(client, db_session):
    r = client.post("/api/contact", json={
        **CONTACT, "email": "", "phone": "+226 70 26 46 70", "request_type": "Prise de rendez-vous",
        "preferred_at": "2026-12-15T10:30",
    })
    assert r.status_code == 201
    with db_session() as s:
        saved = s.get(ContactRequest, r.json()["id"])
        assert saved.email is None and saved.phone == "+226 70 26 46 70"
        assert saved.preferred_at.isoformat() == "2026-12-15T10:30:00"


def test_contact_needs_email_or_phone(client):
    r = client.post("/api/contact", json={**CONTACT, "email": None})
    assert r.status_code == 422
    assert client.post("/api/contact", json={**CONTACT, "email": "pas-un-email"}).status_code == 422


def test_contact_is_rate_limited(client):
    codes = [client.post("/api/contact", json=CONTACT).status_code for _ in range(6)]
    assert codes == [201] * 5 + [429]


def test_chat_rules(client):
    assert "devis" in client.post("/api/chat", json={"message": "Quel est le prix ?"}).json()["reply"]
    assert "Je n’ai pas" in client.post("/api/chat", json={"message": "météo"}).json()["reply"]


# ---------- Administration ----------

def test_admin_disabled_without_token(client):
    assert client.get("/api/admin/contacts").status_code == 503


def test_admin_rejects_wrong_token(client, admin_headers):
    r = client.get("/api/admin/contacts", headers={"Authorization": "Bearer faux"})
    assert r.status_code == 401
    assert client.get("/api/admin/contacts").status_code == 401


def test_admin_lists_and_updates_requests(client, admin_headers):
    first = client.post("/api/contact", json=CONTACT).json()["id"]
    client.post("/api/contact", json={**CONTACT, "full_name": "Moussa Diallo", "request_type": "Solution FinTech"})

    data = client.get("/api/admin/contacts", headers=admin_headers).json()
    assert [d["full_name"] for d in data] == ["Moussa Diallo", "Awa Traoré"]  # plus récentes d'abord

    r = client.patch(f"/api/admin/contacts/{first}", json={"status": "traite"}, headers=admin_headers)
    assert r.status_code == 200 and r.json()["status"] == "traite"

    done = client.get("/api/admin/contacts", params={"status": "traite"}, headers=admin_headers).json()
    assert [d["id"] for d in done] == [first]


PUBLICATION = {
    "title": "SDS au salon du numérique", "published_on": "2026-11-20",
    "summary": "Présentation de nos plateformes de paiement.", "link_url": "https://example.org/article",
    "image_url": "", "is_published": True,
}


def test_publications_crud_and_public_list(client, admin_headers):
    assert client.get("/api/publications").json() == []
    assert client.post("/api/admin/publications", json=PUBLICATION).status_code == 401  # sans jeton

    first = client.post("/api/admin/publications", json=PUBLICATION, headers=admin_headers).json()
    assert first["image_url"] is None
    client.post("/api/admin/publications", headers=admin_headers,
                json={**PUBLICATION, "title": "Brouillon interne", "is_published": False})
    client.post("/api/admin/publications", headers=admin_headers,
                json={**PUBLICATION, "title": "Plus récente", "published_on": "2026-12-01"})

    public = client.get("/api/publications").json()
    assert [p["title"] for p in public] == ["Plus récente", "SDS au salon du numérique"]  # brouillon masqué
    assert "is_published" not in public[0]
    assert len(client.get("/api/admin/publications", headers=admin_headers).json()) == 3

    r = client.put(f"/api/admin/publications/{first['id']}", headers=admin_headers,
                   json={**PUBLICATION, "title": "Titre corrigé"})
    assert r.status_code == 200 and r.json()["title"] == "Titre corrigé"

    assert client.delete(f"/api/admin/publications/{first['id']}", headers=admin_headers).status_code == 204
    assert client.delete(f"/api/admin/publications/{first['id']}", headers=admin_headers).status_code == 404
    assert [p["title"] for p in client.get("/api/publications").json()] == ["Plus récente"]


def test_publication_validation(client, admin_headers):
    bad_link = {**PUBLICATION, "link_url": "javascript:alert(1)"}
    assert client.post("/api/admin/publications", json=bad_link, headers=admin_headers).status_code == 422
    assert client.post("/api/admin/publications", json={**PUBLICATION, "title": "x"},
                       headers=admin_headers).status_code == 422


def test_publication_kinds(client, admin_headers):
    post = lambda body: client.post("/api/admin/publications", json=body, headers=admin_headers)  # noqa: E731
    # sans type : annonce, sans lien vidéo
    assert post(PUBLICATION).json()["kind"] == "annonce"
    # une vidéo exige un lien vidéo, une image exige une image
    assert post({**PUBLICATION, "kind": "video"}).status_code == 422
    assert post({**PUBLICATION, "kind": "image", "image_url": ""}).status_code == 422
    assert post({**PUBLICATION, "kind": "inconnu"}).status_code == 422
    assert post({**PUBLICATION, "kind": "video", "video_url": "javascript:alert(1)"}).status_code == 422

    video = post({**PUBLICATION, "kind": "video", "video_url": "https://youtu.be/abcdefghijk"})
    assert video.status_code == 201 and video.json()["video_url"] == "https://youtu.be/abcdefghijk"
    image = post({**PUBLICATION, "kind": "image", "image_url": "/images/photo.jpg"})
    assert image.status_code == 201
    # un lien vidéo n'est gardé que pour une vidéo
    assert post({**PUBLICATION, "video_url": "https://youtu.be/abcdefghijk"}).json()["video_url"] is None

    kinds = {p["kind"] for p in client.get("/api/publications").json()}
    assert kinds == {"annonce", "video", "image"}


def test_admin_update_validation(client, admin_headers):
    assert client.patch("/api/admin/contacts/999", json={"status": "traite"},
                        headers=admin_headers).status_code == 404
    rid = client.post("/api/contact", json=CONTACT).json()["id"]
    assert client.patch(f"/api/admin/contacts/{rid}", json={"status": "archive"},
                        headers=admin_headers).status_code == 422


# ---------- Mode maintenance ----------

def test_maintenance_toggle(client, admin_headers):
    assert client.get("/api/status").json()["maintenance"] is False
    assert client.put("/api/admin/maintenance", json={"maintenance": True}).status_code == 401

    r = client.put("/api/admin/maintenance", headers=admin_headers,
                   json={"maintenance": True, "message": "  Retour vers 18 h.  "})
    assert r.status_code == 200
    status = client.get("/api/status").json()
    assert status["maintenance"] is True
    assert status["message"] == "Retour vers 18 h."

    client.put("/api/admin/maintenance", headers=admin_headers, json={"maintenance": False, "message": ""})
    status = client.get("/api/status").json()
    assert status["maintenance"] is False
    assert status["message"] is None
