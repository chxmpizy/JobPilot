import pytest

# --- ต้อง login ก่อน ---

@pytest.mark.parametrize("method, path", [
    ("get", "/applications"),
    ("post", "/applications"),
    ("get", "/applications/1"),
    ("put", "/applications/1"),
    ("delete", "/applications/1"),
])
def test_requires_login(anonymous_client, method, path):
    assert anonymous_client.request(method, path).status_code == 401


# --- เห็นเฉพาะของตัวเอง ---

def test_list_shows_only_own_applications(client, other_client, make_application):
    make_application(company="Ann's job")
    other_client.post("/applications", json={"company": "Bob's job", "position": "SRE"})

    assert [a["company"] for a in client.get("/applications").json()] == ["Ann's job"]
    assert [a["company"] for a in other_client.get("/applications").json()] == ["Bob's job"]


def test_cannot_read_update_or_delete_others(client, other_client, make_application):
    id = make_application(company="Ann's job")["id"]
    data = {"company": "Hacked", "position": "SRE", "status": "rejected"}

    assert other_client.get(f"/applications/{id}").status_code == 404
    assert other_client.put(f"/applications/{id}", json=data).status_code == 404
    assert other_client.delete(f"/applications/{id}").status_code == 404
    assert client.get(f"/applications/{id}").json()["company"] == "Ann's job"   # ของ Ann ยังอยู่ครบ


def test_cannot_set_owner_from_request_body(client, other_client):
    created = other_client.post(
        "/applications", json={"company": "Sneaky", "position": "SRE", "user_id": 1}
    ).json()

    assert other_client.get(f"/applications/{created['id']}").status_code == 200
    assert client.get("/applications").json() == []