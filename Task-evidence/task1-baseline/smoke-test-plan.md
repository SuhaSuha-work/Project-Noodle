# Test Plan – Task 1 Baseline Testing

## Objective
The purpose of this test plan is to validate the core functionality of the Noodle application through smoke testing and baseline verification. The testing will ensure that critical pages, widgets, and APIs are functioning correctly before deeper testing begins.

---

## Scope

### In Scope
The following areas will be tested:

1. Homepage (/)
2. Stablecoins List (/stablecoins)
3. Stablecoin Detail Page
4. User Profile / Settings (/settings)
5. Core API endpoints via Postman
6. Docker container health and application startup

### Out of Scope
The following are not included in this testing phase:

- Performance testing
- Security testing
- Cross-browser testing
- Mobile responsiveness testing
- Advanced edge case validation

---

## Testing Approach

### 1. Smoke Testing
Basic verification that major features and pages load successfully without blocking issues.

Focus areas:
- Page loading
- Widget visibility
- Data rendering
- Navigation
- Form availability

### 2. UI Validation
Verification of visible UI components and expected fields.

Focus areas:
- Tables
- Charts
- Widgets
- Search functionality
- Pagination
- Profile settings fields

### 3. API Validation
Basic API testing through Postman to verify endpoints return valid responses.

Endpoints:
- GET /stablecoins/list
- GET /stablecoins/detail
- GET /stablecoins/top-growth
- GET /stablecoins/most-talked

Checks:
- Status code validation
- Response structure
- Data availability

### 4. Environment Validation
Verify the test environment is functioning correctly.

Checks:
- Docker containers running
- Frontend accessible
- API accessible
- Browser console errors
- Logs reviewed if issues occur

---

## Test Focus Areas for Upcoming Weeks

### 1. Functional Testing
Perform deeper validation of all application features including forms, navigation, and user workflows.

### 2. API Testing
Expand Postman coverage with:
- Positive test cases
- Negative test cases
- Invalid parameter testing
- Response validation

### 3. Data Validation Testing
Verify that displayed UI data matches API responses and updates correctly.

### 4. Regression Testing
Retest previously working functionality after fixes or updates to ensure no new defects are introduced.

### 5. Stability & Error Handling
Test how the application behaves when:
- API responses fail
- Data is missing
- Invalid inputs are provided
- Slow loading occurs

---

## Risks & Assumptions

### Risks
- API warm-up delays may cause temporary missing data
- Docker container issues may impact testing
- Some widgets may depend on external or delayed data sources

### Assumptions
- Docker containers are running successfully
- API endpoints are available
- Test environment remains stable during testing
- User is logged in with a test account

---

## Deliverables
The following deliverables will be completed:

- Smoke Test Report
- Baseline Evidence Screenshots
- Postman Collection
- Test Plan Documentation
- Initial Findings Report

---

## Success Criteria
Testing will be considered successful if:

- Critical pages load successfully
- Core widgets display expected data
- APIs return valid responses
- No blocking issues prevent application usage
- Test evidence is captured successfully