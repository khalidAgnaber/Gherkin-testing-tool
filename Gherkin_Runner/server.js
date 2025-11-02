const express = require('express');
const bodyParser = require('body-parser');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.static('public'));
app.use(bodyParser.json());

app.post('/run', (req, res) => {
    const { gherkin } = req.body;

    if(!gherkin) {
        return res.send(`<div class="error-message">Gherkin scenario is required.</div>`);
    }

    const featurePath = path.join(__dirname, 'features', 'dynamic.feature');
    fs.writeFileSync(featurePath, gherkin, 'utf-8');

    const cmd = `npx cucumber-js --format json --require ./steps/steps.js --require ./features/support/hooks.js --require ./features/support/world.js features/dynamic.feature`;

    exec(cmd, (error, stdout, stderr) => {
        if (error) {
            let results;
            try {
                results = JSON.parse(stdout);
                const summaryHTML = createHTMLSummary(results, true); 
                return res.send(summaryHTML);
            } catch (e) {
                return res.send(`<div class="error-message">Test fail</div>`);
            }
        }

        let results;
        try {
            results = JSON.parse(stdout);
        } catch (e) {
            return res.send(`<div class="error-message">Error parsing test results: ${e.message}</div>`);
        }

        const summaryHTML = createHTMLSummary(results, false);
        res.send(summaryHTML);
    });
});

function createHTMLSummary(results, forceFail = false) {
    let totalScenarios = 0;
    let passedScenarios = 0;
    let failedScenarios = 0;
    let skippedScenarios = 0;

    let totalSteps = 0;
    let passedSteps = 0;
    let failedSteps = 0;
    let skippedSteps = 0;

    let html = '';

    if (results.length === 0) {
        html += `<div class="no-results">No test results found.</div>`;
        return html;
    }

    for (const feature of results) {
        if (!feature.elements) continue;

        html += `<div class="feature"><h2>Feature: ${escapeHTML(feature.name)}</h2>`;
        for (const scenario of feature.elements) {
            totalScenarios++;
            const scenarioStatus = scenarioStatusFromSteps(scenario.steps);
            if (scenarioStatus === 'passed') passedScenarios++;
            else if (scenarioStatus === 'failed') failedScenarios++;
            else skippedScenarios++;

            html += `<div class="scenario"><h3>Scenario: ${escapeHTML(scenario.name)}</h3>`;
            html += `<div class="steps">`;

            for (const step of scenario.steps) {
                if (step.hidden) continue; 
                totalSteps++;
                let stepClass = '';
                let errorDetails = '';
                if (step.result.status === 'passed') {
                    stepClass = 'step-passed';
                    passedSteps++;
                } else if (step.result.status === 'failed') {
                    stepClass = 'step-failed';
                    failedSteps++;
                    if (step.result.error_message) {
                        errorDetails = `<div class="error-details">${escapeHTML(step.result.error_message)}</div>`;
                    }
                } else if (step.result.status === 'skipped') {
                    stepClass = 'step-skipped';
                    skippedSteps++;
                } else {
                    stepClass = 'step-skipped';
                    skippedSteps++;
                }

                html += `<div class="step ${stepClass}">${escapeHTML(step.keyword + step.name)}${errorDetails}</div>`;
            }

            html += `</div></div>`;
        }
        html += `</div>`;
    }

    const failIndicator = (failedScenarios > 0 || forceFail) ? `<div class="error-message">Test fail</div>` : '';

    html = `
    ${failIndicator}
    <div class="result-summary">
      <h2>Test Results</h2>
      <p><span class="count-passed">Passed scenarios: ${passedScenarios}</span> | <span class="count-failed">Failed scenarios: ${failedScenarios}</span> | <span class="count-skipped">Skipped scenarios: ${skippedScenarios}</span></p>
      <p><span class="count-passed">Passed steps: ${passedSteps}</span> | <span class="count-failed">Failed steps: ${failedSteps}</span> | <span class="count-skipped">Skipped steps: ${skippedSteps}</span></p>
    </div>` + html;

    return html;
}

function scenarioStatusFromSteps(steps) {
    let hasFailed = false;
    let hasPassed = true;
    let allSkipped = true;
    for (const step of steps) {
        if (step.hidden) continue;
        if (step.result.status === 'failed') {
            hasFailed = true;
        }
        if (step.result.status !== 'passed' && step.result.status !== 'skipped') {
            hasPassed = false;
        }
        if (step.result.status !== 'skipped') {
            allSkipped = false;
        }
    }
    if (hasFailed) return 'failed';
    if (allSkipped) return 'skipped';
    if (hasPassed) return 'passed';
    return 'skipped';
}

function escapeHTML(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
