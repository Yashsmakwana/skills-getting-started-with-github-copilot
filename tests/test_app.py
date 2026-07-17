"""
Backend tests for the Mergington High School Activities API.
Uses AAA (Arrange-Act-Assert) pattern with pytest.
"""

import pytest
from fastapi.testclient import TestClient
from src.app import app

client = TestClient(app)


class TestGetActivities:
    """Test retrieving the activities list."""

    def test_get_activities_returns_200(self):
        """Arrange-Act-Assert: GET /activities returns success."""
        # Arrange: TestClient is ready
        # Act: Make the request
        response = client.get("/activities")
        # Assert: Response status is 200
        assert response.status_code == 200

    def test_get_activities_returns_dict(self):
        """Arrange-Act-Assert: GET /activities returns a dictionary."""
        # Arrange: TestClient is ready
        # Act: Make the request
        response = client.get("/activities")
        data = response.json()
        # Assert: Response is a dictionary
        assert isinstance(data, dict)

    def test_get_activities_contains_expected_activities(self):
        """Arrange-Act-Assert: GET /activities includes Chess Club."""
        # Arrange: TestClient is ready
        # Act: Make the request
        response = client.get("/activities")
        data = response.json()
        # Assert: Chess Club is in the response
        assert "Chess Club" in data


class TestSignupForActivity:
    """Test signing up for an activity."""

    def test_signup_new_participant_returns_200(self):
        """Arrange-Act-Assert: POST /activities/{activity}/signup with new email returns success."""
        # Arrange: Setup test data
        activity_name = "Chess Club"
        email = "testuser@mergington.edu"
        # Act: Sign up
        response = client.post(
            f"/activities/{activity_name}/signup?email={email}"
        )
        # Assert: Response is 200
        assert response.status_code == 200

    def test_signup_new_participant_returns_success_message(self):
        """Arrange-Act-Assert: Signup response includes success message."""
        # Arrange: Setup test data
        activity_name = "Programming Class"
        email = "newstudent@mergington.edu"
        # Act: Sign up
        response = client.post(
            f"/activities/{activity_name}/signup?email={email}"
        )
        data = response.json()
        # Assert: Response contains expected message
        assert "message" in data
        assert "Signed up" in data["message"]

    def test_signup_duplicate_participant_returns_400(self):
        """Arrange-Act-Assert: Signup with existing participant returns error."""
        # Arrange: Use an existing participant
        activity_name = "Chess Club"
        email = "michael@mergington.edu"  # Already signed up
        # Act: Try to sign up
        response = client.post(
            f"/activities/{activity_name}/signup?email={email}"
        )
        # Assert: Response is 400 (Bad Request)
        assert response.status_code == 400

    def test_signup_duplicate_participant_returns_error_detail(self):
        """Arrange-Act-Assert: Duplicate signup error includes detail message."""
        # Arrange: Use an existing participant
        activity_name = "Gym Class"
        email = "john@mergington.edu"  # Already signed up
        # Act: Try to sign up
        response = client.post(
            f"/activities/{activity_name}/signup?email={email}"
        )
        data = response.json()
        # Assert: Error detail is present
        assert "detail" in data
        assert "already signed up" in data["detail"].lower()

    def test_signup_nonexistent_activity_returns_404(self):
        """Arrange-Act-Assert: Signup for non-existent activity returns 404."""
        # Arrange: Setup test data with invalid activity
        activity_name = "Nonexistent Activity"
        email = "student@mergington.edu"
        # Act: Try to sign up
        response = client.post(
            f"/activities/{activity_name}/signup?email={email}"
        )
        # Assert: Response is 404
        assert response.status_code == 404


class TestUnregisterForActivity:
    """Test unregistering a participant from an activity."""

    def test_unregister_existing_participant_returns_200(self):
        """Arrange-Act-Assert: DELETE removes existing participant successfully."""
        # Arrange: Setup test data with an existing participant
        activity_name = "Chess Club"
        email = "michael@mergington.edu"
        # Act: Remove the participant
        response = client.delete(
            f"/activities/{activity_name}/participants/{email}"
        )
        # Assert: Response is 200
        assert response.status_code == 200

    def test_unregister_existing_participant_returns_message(self):
        """Arrange-Act-Assert: Unregister response includes confirmation message."""
        # Arrange: Setup test data
        activity_name = "Programming Class"
        email = "emma@mergington.edu"
        # Act: Remove the participant
        response = client.delete(
            f"/activities/{activity_name}/participants/{email}"
        )
        data = response.json()
        # Assert: Response contains success message
        assert "message" in data
        assert "Unregistered" in data["message"]

    def test_unregister_nonexistent_participant_returns_404(self):
        """Arrange-Act-Assert: Remove non-existent participant returns 404."""
        # Arrange: Setup test data with non-existent participant
        activity_name = "Art Club"
        email = "nonexistent@mergington.edu"
        # Act: Try to remove non-existent participant
        response = client.delete(
            f"/activities/{activity_name}/participants/{email}"
        )
        # Assert: Response is 404
        assert response.status_code == 404

    def test_unregister_nonexistent_activity_returns_404(self):
        """Arrange-Act-Assert: Remove from non-existent activity returns 404."""
        # Arrange: Setup test data with invalid activity
        activity_name = "Nonexistent Activity"
        email = "student@mergington.edu"
        # Act: Try to remove from non-existent activity
        response = client.delete(
            f"/activities/{activity_name}/participants/{email}"
        )
        # Assert: Response is 404
        assert response.status_code == 404
