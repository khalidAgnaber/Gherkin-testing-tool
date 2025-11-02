const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the "landing" folder
app.use(express.static(path.join(__dirname)));

// Default route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Landing page running on http://localhost:${PORT}`);
});
