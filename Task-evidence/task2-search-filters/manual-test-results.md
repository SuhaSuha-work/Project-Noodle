# Manual Test Execution - Search & Filters

**Date:** 15/May/2026
**Tester:** Suha
**Environment:** Docker (localhost:3000)
**Browser:** [Google Chrome]


## Scenario 1: Search for a specific stablecoin by name
**Given:** I am on the Stablecoins page
**When:** I enter "USDT" in the search box
**Then:** I should see only stablecoins matching "USDT"
	  And the table should update within 2 seconds
  	  And the URL should include "q=USDT" parameter
- **Status:** ⚠️ Partial Pass 
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Entered "USDT" in search box
  4. Observed filtered results
- **Actual result:** Only USDT related coins displayed without the URL changing
- **Response time:** ~1.2 seconds
- **URL parameter:** Missing
- **Screenshot:** screenshots/scenario-1.png
- **Notes:** [	Search functionality works, but URL state is not synced with search input.
		Expected URL: `http://localhost:3000/stablecoins?q=USDT`
		Actual URL remained: `http://localhost:3000/stablecoins`	]


## Scenario 2: Search with partial match

**Given:** I am on the Stablecoins page
**When:** I enter "USD" in the search box
**Then:** I should see all stablecoins containing "USD" in their name
- **Status:** ✅ Pass 
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Entered "USD" in search box
  4. Observed filtered results
- **Actual result:** All stablecoins containing "USD" in their name were displayed
- **Response time:** ~1 second
- **Screenshot:** screenshots/scenario-2.png


## Scenario 3: Search with no results 

**Given:** I am on the Stablecoins page
**When:** I enter "NONEXISTENTCOIN123" in the search box
**Then:** I should see "No results found" message
  	  And the table should be empty
- **Status:** ✅ Pass
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Entered "NONEXISTENTCOIN123" in search box
  4. Observed results
- **Actual result:** "No stablecoins match your search" message along with empty table was displayed
- **Response time:** ~1 second
- **Screenshot:** screenshots/scenario3.png


## Scenario 4: Clear search

**Given:** I am on the Stablecoins page 
	   I searched for "USDT"
  	   And search results are displayed
**When:** I clear the search box 
**Then:** I should see the full list of stablecoins
  	  And the URL should not include "q=" parameter
- **Status:** ✅ Pass 
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Searched for "USDT"
  4. Search results are displayed
  5. I clear the search box
  6. Observed results
- **Actual result:** Full list of stablecoins were displayed. URL parameter didnot include "q=" parameter
- **Response time:** ~2 seconds
- **Screenshot:** screenshots/scenario-4.png
- **Notes:** URL parameter didnot change because there wasn't any "q=" parameter in the beginning. 


## Scenario 5: Search with special characters 

**Given:** I am on the Stablecoins page
**When:** I enter "USD@#$%" in the search box
**Then:** Search should handle special characters gracefully
  	  And no console errors should appear
 
- **Status:** ⚠️ Partial Pass 
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Searched for "USD@#$%"
  4. Observed results
- **Actual result:** "No stablecoins match your search" message was displayed but the console showed some 'width' & 'height' errors
- **Response time:** ~1.2 seconds
- **Screenshot:** screenshots/scenario-5.png


## Scenario 6: Search debouncing

**Given:** I am on the Stablecoins page
**When:** I type "U" then "S" then "D" then "T" quickly
**Then:**  Only one API call should be made after I stop typing

- **Status:** ✅ Pass
- **Steps executed:**
  1. Opened http://localhost:3000/stablecoins page
  2. Waited for table to load
  3. Typed USDT quickly
  4. Observed results
- **Actual result:** Only one API call was made after i stopped typing, and results were shown
- **Response time:** ~2 seconds
- **Screenshot:** screenshots/scenario-6.png
