document.getElementById('testForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const gherkin = document.getElementById('gherkin').value;

    const loadingSpinner = document.getElementById('loading-spinner');
    const resultContainer = document.getElementById('result');

    // Show loading spinner
    loadingSpinner.classList.remove('hidden');

    const response = await fetch('/run', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ gherkin })
    });

    const resultText = await response.text();

    // Hide loading spinner
    loadingSpinner.classList.add('hidden');

    // Show results
    resultContainer.innerHTML = resultText;
});
