import requests
import sys
import json
from datetime import datetime

class GreenhouseAPITester:
    def __init__(self, base_url="https://greenhouse-select.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2, ensure_ascii=False)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_get_models(self):
        """Test getting greenhouse models"""
        success, response = self.run_test("Get Models", "GET", "models", 200)
        if success and isinstance(response, list) and len(response) > 0:
            print(f"   Found {len(response)} models")
            # Check if models have required fields
            first_model = response[0]
            required_fields = ['id', 'name', 'price_from', 'frame', 'step', 'description', 'features', 'image_url']
            missing_fields = [field for field in required_fields if field not in first_model]
            if missing_fields:
                print(f"   ⚠️  Missing fields in model: {missing_fields}")
            else:
                print(f"   ✅ Model structure is correct")
        return success, response

    def test_get_recommendation(self):
        """Test getting recommendation based on quiz answers"""
        test_answers = {
            "purpose": "vegetables",
            "size": "3x6",
            "durability": "reinforced",
            "budget": "25to30",
            "options": ["auto_vent", "thermometer"]
        }
        
        success, response = self.run_test(
            "Get Recommendation", 
            "POST", 
            "recommend", 
            200, 
            data=test_answers
        )
        
        if success and 'recommended_model' in response:
            model = response['recommended_model']
            print(f"   Recommended: {model.get('name', 'Unknown')}")
            return True, response
        return success, response

    def test_create_lead(self):
        """Test creating a lead"""
        test_lead = {
            "name": f"Test User {datetime.now().strftime('%H%M%S')}",
            "phone": "+7 (927) 123-45-67",
            "city": "Туймазы",
            "quiz_answers": {
                "purpose": "vegetables",
                "size": "3x6", 
                "durability": "reinforced",
                "budget": "25to30",
                "options": ["auto_vent"]
            }
        }
        
        success, response = self.run_test(
            "Create Lead",
            "POST",
            "leads",
            200,
            data=test_lead
        )
        
        if success:
            lead_id = response.get('id')
            print(f"   Created lead with ID: {lead_id}")
            print(f"   Recommended model: {response.get('recommended_model')}")
            return True, response
        return success, response

    def test_get_leads(self):
        """Test getting all leads (admin endpoint)"""
        return self.run_test("Get All Leads", "GET", "leads", 200)

    def test_invalid_endpoints(self):
        """Test invalid endpoints return proper errors"""
        success, _ = self.run_test("Invalid Endpoint", "GET", "nonexistent", 404)
        return success

    def test_invalid_recommendation_data(self):
        """Test recommendation with invalid data"""
        invalid_data = {
            "purpose": "invalid_purpose",
            "size": "invalid_size",
            "durability": "invalid_durability", 
            "budget": "invalid_budget",
            "options": []
        }
        
        # This might return 200 with a default recommendation or 422 for validation error
        success, response = self.run_test(
            "Invalid Recommendation Data",
            "POST", 
            "recommend",
            200,  # Expecting 200 as the backend might handle invalid data gracefully
            data=invalid_data
        )
        return success, response

def main():
    print("🌱 Starting Greenhouse Quiz API Tests")
    print("=" * 50)
    
    tester = GreenhouseAPITester()
    
    # Run all tests
    print("\n📋 Testing Core API Endpoints...")
    tester.test_root_endpoint()
    tester.test_get_models()
    tester.test_get_recommendation()
    tester.test_create_lead()
    tester.test_get_leads()
    
    print("\n🔍 Testing Error Handling...")
    tester.test_invalid_endpoints()
    tester.test_invalid_recommendation_data()
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print(f"\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure.get('test', 'Unknown')}: {failure}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())