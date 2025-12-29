@login @smoke
Feature: User Login
  As a user
  I want to log into the application
  So that I can access my account

  Background:
    Given I am on the login page

  @positive
  Scenario: Successful login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page
    And I should see "Products" as page title

  @negative
  Scenario: Failed login with invalid credentials
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see an error message
    And I should remain on the login page

  @negative
  Scenario: Failed login with locked out user
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see an error message containing "locked out"

  @negative
  Scenario: Failed login with empty username
    When I login with username "" and password "secret_sauce"
    Then I should see an error message containing "Username is required"

  @negative
  Scenario: Failed login with empty password
    When I login with username "standard_user" and password ""
    Then I should see an error message containing "Password is required"

  @regression
  Scenario Outline: Login with multiple users
    When I login with username "<username>" and password "<password>"
    Then the login should "<result>"

    Examples:
      | username                | password     | result |
      | standard_user           | secret_sauce | pass   |
      | locked_out_user         | secret_sauce | fail   |
      | problem_user            | secret_sauce | pass   |
      | performance_glitch_user | secret_sauce | pass   |
      | invalid_user            | wrong_pass   | fail   |
