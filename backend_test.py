import requests
import sys
import json
import os


class LeadsAPITester:
    """Смоук-тесты API заявок сайта СтальКаркас.

    Запуск: python backend_test.py [base_url]
    base_url по умолчанию берётся из BACKEND_URL или http://localhost:8000
    """

    def __init__(self, base_url=None):
        self.base_url = base_url or os.environ.get("BACKEND_URL", "http://localhost:8000")
        self.api_url = f"{self.base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        url = f"{self.api_url}/{endpoint}" if endpoint else self.api_url
        headers = {"Content-Type": "application/json", **(headers or {})}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")

        try:
            if method == "GET":
                response = requests.get(url, headers=headers, timeout=10)
            elif method == "POST":
                response = requests.post(url, json=data, headers=headers, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:300]}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:300],
                })

            try:
                return success, response.json()
            except Exception:
                return success, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({"test": name, "error": str(e)})
            return False, {}

    def test_root(self):
        return self.run_test("API root", "GET", "", 200)

    def test_create_lead_full(self):
        payload = {
            "name": "Тест Тестович",
            "phone": "+7 (912) 345-67-89",
            "email": "test@example.com",
            "building_type": "sklady",
            "area": "1500",
            "comment": "Нужен склад в Казани",
            "page": "/sklady/",
            "form_name": "backend_test",
            "utm": {"utm_source": "yandex", "utm_campaign": "test", "bogus_key": "dropped"},
        }
        success, lead = self.run_test("Create lead (full)", "POST", "leads", 200, payload)
        if success:
            assert lead.get("id"), "lead id missing"
            assert "bogus_key" not in lead.get("utm", {}), "utm not filtered"
            print(f"   Lead id: {lead['id']}")
        return success, lead

    def test_create_lead_minimal(self):
        payload = {"name": "Минимальный", "phone": "+7 (900) 000-11-22"}
        return self.run_test("Create lead (minimal)", "POST", "leads", 200, payload)

    def test_create_lead_bad_phone(self):
        payload = {"name": "Плохой телефон", "phone": "123"}
        return self.run_test("Reject short phone", "POST", "leads", 422, payload)

    def test_create_lead_no_name(self):
        payload = {"phone": "+7 (900) 000-11-22"}
        return self.run_test("Reject missing name", "POST", "leads", 422, payload)

    def test_get_leads_requires_token(self):
        return self.run_test("List leads w/o token → 403", "GET", "leads", 403)

    def test_get_leads_bad_limit(self):
        # Query(ge=1) валидируется до тела обработчика, поэтому 422 не зависит от токена
        return self.run_test("List leads limit=-1 → 422", "GET", "leads?limit=-1", 422)

    def test_get_leads(self):
        token = os.environ.get("ADMIN_TOKEN")
        if not token:
            print("\n⚠️  ADMIN_TOKEN не задан — пропускаю позитивный тест списка заявок")
            return True, []
        success, leads = self.run_test("List leads", "GET", "leads", 200, headers={"X-Admin-Token": token})
        if success:
            assert isinstance(leads, list), "leads is not a list"
            print(f"   Leads in DB: {len(leads)}")
        return success, leads

    def run_all(self):
        self.test_root()
        self.test_create_lead_full()
        self.test_create_lead_minimal()
        self.test_create_lead_bad_phone()
        self.test_create_lead_no_name()
        self.test_get_leads_requires_token()
        self.test_get_leads_bad_limit()
        self.test_get_leads()

        print(f"\n{'=' * 50}")
        print(f"Tests passed: {self.tests_passed}/{self.tests_run}")
        if self.failed_tests:
            print("Failed tests:")
            print(json.dumps(self.failed_tests, indent=2, ensure_ascii=False))
        return self.tests_passed == self.tests_run


if __name__ == "__main__":
    base = sys.argv[1] if len(sys.argv) > 1 else None
    tester = LeadsAPITester(base)
    ok = tester.run_all()
    sys.exit(0 if ok else 1)
