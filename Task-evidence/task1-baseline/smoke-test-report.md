# Smoke Test Report

## Project Information
**Project Name:** Noodle
**Test Type:** Smoke Testing  
**Environment:** Local Docker Environment  
**Frontend URL:** http://localhost:3000  
**API URL:** http://localhost:3000/api  
**Date Tested:** 10 May 2026  
**Tester:** Suha

---

# Objective

The purpose of this smoke test was to verify that the core pages, widgets, and APIs of the Noodle application load successfully and are functioning without major blocking issues.

---

# Test Preconditions

Before smoke testing:

- Docker containers were running successfully
- Application was accessible at `http://localhost:3000`
- User login was required to access `/settings`
- A valid test account was used to log into the application


# Test Summary

| Area | Status | Notes |
|-------|--------|-------|
| Homepage | ✅ Pass | Loaded successfully |
| Stablecoins List | ✅ Pass | Table data displayed |
| Stablecoin Detail | ✅ Pass | Metrics and charts visible |
| User Settings | ✅ Pass | Profile form loaded |
| API Availability | ✅ Pass | Endpoints returned response |

---

# Test Results

## 1. Homepage (/)

| Test Item | Result | Notes |
|------------|--------|-------|
| Homepage loads | ✅ Pass | Page loaded successfully |
| Overview section | ✅ Pass | Visible |
| Top Gaining Project widget | ✅ Pass | Data displayed |
| Most Talked About Project widget | ✅ Pass | Data displayed |
| Number of Tracked Stablecoins | ✅ Pass | Count visible |
| Total Active Users | ✅ Pass | Percentage change displayed |

---

## 2. Stablecoins List (/stablecoins)

| Test Item | Result | Notes |
|------------|--------|-------|
| Table loads with data | ✅ Pass | Rows displayed |
| Required columns visible | ✅ Pass | All columns present |
| Search input | ✅ Pass | Search box visible |
| Search functionality | ✅ Pass | Search returned results |
| Pagination | ✅ Pass | Navigation working |

### Verified Columns
- Name  
- Price  
- Volume (24h)  
- Market Cap  
- Circulating Supply  
- Brief Introduction  
- Backing Mechanism  
- Best Yield  
- Depegging History

---

## 3. Stablecoin Detail Page

| Test Item | Result | Notes |
|------------|--------|-------|
| Community Health Score | ✅ Pass | Visible |
| Authentic Engagement | ✅ Pass | Data displayed |
| Community Growth | ✅ Pass | Visible |
| Recent Activity Drop | ✅ Pass | Displayed |
| Whale Activity | ✅ Pass | Visible |
| Market Metrics | ✅ Pass | Data loaded |
| Correlation Chart | ✅ Pass | Chart displayed |
| Best Yields Table | ✅ Pass | Data visible |

---

## 4. User Profile / Settings (/settings)

**Precondition:** User must be logged in.

| Test Item | Result | Notes |
|------------|--------|-------|
| Profile tab loads | ✅ Pass | Loaded successfully |
| Avatar | ✅ Pass | Visible |
| Display Name field | ✅ Pass | Present |
| Username field | ✅ Pass | Present |
| Email field | ✅ Pass | Present |
| Birthday field | ✅ Pass | Present |
| Bio field | ✅ Pass | Present |
| Social Accounts | ❌ Fail | X/Twitter and Telegram not visible |
| Save button | ✅ Pass | Button available |

---

## Browser Console Check

**Status:** ⚠️ Minor Issues Found

Observed repeated console warnings/errors related to SVG rendering:

```text
Error: <svg> attribute width: Expected length, "inherit"
Error: <svg> attribute height: Expected length, "inherit"
```

**Impact:**  
No visible blocking impact observed. Pages and widgets continued to load successfully.

**Severity:** Low (UI/Frontend issue)

**Reproduction Steps:**
1. Open application
2. Navigate to `/stablecoins`
3. Open browser developer tools (`F12`)
4. Go to **Console**
5. Observe repeated SVG attribute errors

---

# Docker Container Status

**Status:** ✅ Pass

Docker containers started successfully and remained running during testing.

Verified using:

```
bash
docker ps -a
```

---

## Issues Found

### Issue 1: Social Accounts section missing in Settings

**Severity:** Medium

**Description:**  
Social Accounts section (X/Twitter and Telegram) could not be located in the Profile/Settings page.

**Steps to Reproduce:**
1. Open application
2. Login to a valid test account.
3. Navigate to `/settings`
4. Open Profile tab
5. Observe missing Social Accounts section

**Expected Result:**  
Social Accounts section should display X/Twitter and Telegram fields.

**Actual Result:**  
Social Accounts section was not visible.

---

# Evidence Collected

Screenshots captured for:

- Homepage (Full Page) ✅
- Top Gaining Project Widget ✅
- Most Talked About Widget ✅
- Stablecoins Table ✅
- Search Input ✅
- Community Health Score ✅
- Market Metrics ✅
- Correlation Chart ✅
- User Profile Form ✅
- Social Accounts ❌
- Browser Console ✅
- Docker Containers ✅

---

# Conclusion
# Conclusion

Baseline smoke testing was completed successfully for the major application areas. The homepage, stablecoins list, stablecoin detail pages, and core profile/settings functionality loaded and displayed expected data without blocking failures.

Minor issues were identified during testing, including repeated SVG-related browser console errors and the missing Social Accounts section (X/Twitter and Telegram) in the Settings/Profile page after login. These issues did not block core application usage but should be reviewed in future testing.

Overall, the application is considered stable enough for further functional and API testing.