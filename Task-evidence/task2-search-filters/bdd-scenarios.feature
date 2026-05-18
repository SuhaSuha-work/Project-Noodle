Feature: Stablecoins Search and Filter
  As a user
  I want to search and filter stablecoins
  So that I can find specific stablecoins quickly

Background:
  Given I am on the Stablecoins page
  And the stablecoins list has loaded

Scenario: Search for a specific stablecoin by name
  When I enter "USDT" in the search box
  Then I should see only stablecoins matching "USDT"
  And the table should update within 2 seconds
  And the URL should include "q=USDT" parameter

Scenario: Search with partial match
  When I enter "USD" in the search box
  Then I should see all stablecoins containing "USD" in their name
  And results should include "USDT", "USDC", "USDS"

Scenario: Search with no results
  When I enter "NONEXISTENTCOIN123" in the search box
  Then I should see "No results found" message
  And the table should be empty

Scenario: Clear search
  Given I have searched for "USDT"
  And search results are displayed
  When I clear the search box
  Then I should see the full list of stablecoins
  And the URL should not include "q=" parameter

Scenario: Search with special characters
  When I enter "USD@#$%" in the search box
  Then the search should handle special characters gracefully
  And no console errors should appear

Scenario: Search debouncing
  When I type "U" then "S" then "D" then "T" quickly
  Then the API should not be called for each keystroke
  And only one API call should be made after I stop typing
