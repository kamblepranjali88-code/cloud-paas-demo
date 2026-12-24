const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to Cloud Computing!</h1>
        <h2>PaaS using Render</h2>
        <p>Application deployed successfully!</p>
    `);
});

app.get('/api/info', (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        message: "Application running successfully!",
        status: "Active"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
