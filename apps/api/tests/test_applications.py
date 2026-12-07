# --- สร้าง ---

def test_create_returns_201_with_default_status(client):
    res = client.post("/applications", json={"company": "Acme", "position": "DevOps"})

    assert res.status_code == 201
    body = res.json()
    assert body["company"] == "Acme"
    assert body["status"] == "interested"
    assert body["id"] > 0


def test_create_without_position_returns_422(client):
    res = client.post("/applications", json={"company": "Acme"})

    assert res.status_code == 422


# --- อ่าน ---

def test_get_one_returns_application(client, make_application):
    created = make_application(company="Acme")

    res = client.get(f"/applications/{created['id']}")

    assert res.status_code == 200
    assert res.json() == created


def test_get_missing_returns_404(client):
    assert client.get("/applications/9999").status_code == 404


# --- รายการ: เรียงและกรอง ---

def test_list_sorts_latest_first_and_no_date_last(client, make_application):
    make_application(company="New", applied_at="2026-12-05")
    make_application(company="No date")
    make_application(company="Old", applied_at="2026-12-01")

    res = client.get("/applications")

    assert res.status_code == 200
    assert [a["company"] for a in res.json()] == ["New", "Old", "No date"]


def test_list_filters_by_status(client, make_application):
    make_application(company="Waiting")
    make_application(company="Sent", status="applied")

    res = client.get("/applications", params={"status": "applied"})

    assert res.status_code == 200
    assert [a["company"] for a in res.json()] == ["Sent"]


def test_list_with_unknown_status_returns_422(client):
    assert client.get("/applications", params={"status": "abc"}).status_code == 422


# --- แก้ ---

def test_update_changes_are_saved(client, make_application):
    id = make_application()["id"]
    data = {"company": "Acme", "position": "SRE", "status": "interview"}

    res = client.put(f"/applications/{id}", json=data)

    assert res.status_code == 200
    saved = client.get(f"/applications/{id}").json()
    assert saved["position"] == "SRE"
    assert saved["status"] == "interview"


def test_update_missing_returns_404(client):
    data = {"company": "Acme", "position": "SRE", "status": "applied"}

    assert client.put("/applications/9999", json=data).status_code == 404


# --- ลบ ---

def test_delete_removes_application(client, make_application):
    id = make_application()["id"]

    assert client.delete(f"/applications/{id}").status_code == 204
    assert client.get(f"/applications/{id}").status_code == 404
