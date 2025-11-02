Feature: Handling buttons dynamically
  Scenario: Remove and then add an element
    Given I navigate to "https://the-internet.herokuapp.com/dynamic_controls"
    When I click on the "Remove" button
    Then I should see "It's gone!" on the page
    When I click on the "Add" button
    Then I should see "its not back" on the page

