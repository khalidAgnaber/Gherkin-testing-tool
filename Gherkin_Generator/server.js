const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Serve static files from "public" directory
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.json());

// Endpoint to generate Gherkin scenario
app.post('/generate', (req, res) => {
  console.log('Received request body:', req.body);
  const { website, description } = req.body;

  // Validate input
  if (!website || !description) {
    return res.status(400).json({ error: 'Both website and description are required.' });
  }

  try {
    const gherkinScenario = generateGherkin(website, description);
    res.json(gherkinScenario);
  } catch (error) {
    console.error('Error generating Gherkin:', error.message);
    res.status(500).json({ error: 'Failed to generate Gherkin scenario.' });
  }
});

// Function to generate Gherkin scenario
function generateGherkin(website, description) {
  let featureTitle = "Generated Feature";

  // Determine feature title
  if (/login/i.test(description)) {
    featureTitle = "Login Functionality";
  } else if (/register|signup/i.test(description)) {
    featureTitle = "User Registration";
  } else if (/search/i.test(description)) {
    featureTitle = "Search Functionality";
  } else if (/error|validation/i.test(description)) {
    featureTitle = "Error Handling";
  } else {
    featureTitle = "Dynamic Feature";
  }

  // Determine scenario title
  let scenarioTitle = "Scenario: Generic scenario";
  if (/success|verify|check/i.test(description)) {
    scenarioTitle = "Scenario: Verification scenario";
  } else if (/error|invalid/i.test(description)) {
    scenarioTitle = "Scenario: Error scenario";
  } else if (/search/i.test(description)) {
    scenarioTitle = "Scenario: Search scenario";
  } else {
    scenarioTitle = "Scenario: Generic Actions";
  }

  const steps = [];

  // Step 1: Navigation step
  if (/navigate|visit|go to/i.test(description)) {
    steps.push(`Given I navigate to "${website}"`);
  } else {
    steps.push(`Given I am on "${website}"`);
  }

  // Step 2: Fill steps
  if (/fill.*username/i.test(description) || /enter.*username/i.test(description)) {
    steps.push(`When I fill the "Username" field with a valid username`);
  }

  if (/fill.*password/i.test(description) || /enter.*password/i.test(description)) {
    steps.push(`And I fill the "Password" field with a valid password`);
  }

  if (/fill.*email/i.test(description) || /enter.*email/i.test(description)) {
    steps.push(`And I fill the "Email" field with a valid email address`);
  }

  // Step 3: Action steps
  if (/click.*submit/i.test(description) || /click.*login button/i.test(description)) {
    steps.push(`And I click on the "Submit" button`);
  }

  if (/click.*register/i.test(description)) {
    steps.push(`And I click on the "Register" button`);
  }

  if (/perform login.*invalid credentials/i.test(description)) {
    steps.push(`When I enter invalid credentials and submit`);
    steps.push(`Then I should see an error message`);
  }

  if (/password recovery/i.test(description)) {
    steps.push(`Given I navigate to "${website}/password-recovery"`);
    steps.push(`When I fill in the recovery email field`);
    steps.push(`Then I should see a success message for password recovery`);
  }

  // Step 4: Search-specific steps
  if (/search/i.test(description)) {
    steps.push(`When I enter the search term in the search bar`);
    steps.push(`Then I should see the relevant search results`);
  }

  // Step 5: Validation steps
  if (/verify.*success|check.*success/i.test(description)) {
    steps.push(`Then I should see a success message`);
  } else if (/error|invalid/i.test(description)) {
    steps.push(`Then I should see an appropriate error message`);
  } else if (!steps.some((step) => step.startsWith("Then"))) {
    steps.push(`Then I should see the expected outcome`);
  }

  // Assemble the Gherkin output
  const output = [
    `Feature: ${featureTitle}`,
    `  ${scenarioTitle}`,
    ...steps.map((step) => `    ${step}`),
  ];

  return output;
}

// Start the server
const PORT = 4000;
app.listen(PORT, () => console.log(`Gherkin Generator running on http://localhost:${PORT}`));
