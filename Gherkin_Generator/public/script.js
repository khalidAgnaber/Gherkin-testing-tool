document.getElementById('descriptionForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const website = document.getElementById('website').value.trim();
    const description = document.getElementById('description').value.trim();
    const outputContainer = document.getElementById('gherkinOutput');
    const loadingSpinner = document.getElementById('loading-spinner');

    if (!website || !description) {
        alert("Please provide both the website and the description.");
        return;
    }

    // Show loading spinner
    loadingSpinner.classList.remove('hidden');
    outputContainer.innerHTML = '';

    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ website, description }),
        });

        if (!response.ok) {
            throw new Error('Failed to generate Gherkin.');
        }

        const generatedGherkin = await response.json();
        outputContainer.innerHTML = `<pre>${generatedGherkin.join('\n')}</pre>`;
    } catch (error) {
        outputContainer.innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    } finally {
        // Hide loading spinner after 5 seconds or completion
        setTimeout(() => {
            loadingSpinner.classList.add('hidden');
        }, 5000);
    }
});
