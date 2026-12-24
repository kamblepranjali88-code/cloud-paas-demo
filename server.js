const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>PaaS Cloud Computing Practical</title>
        </head>
        <body>
            <h1>Welcome to Cloud Computing!</h1>
            <h2>Platform as a Service (PaaS)</h2>

            <p>Practical: Cloud Computing Assignment 1</p>
            <p>Platform: Render</p>
            <p>Technology: Node.js and Express</p>

            <hr>

            <h3>Student Details</h3>
            <p>Name: Pranjali Kamble</p>
            <p>Roll Number: 33323</p>
            <p>Department: Information Technology</p>
            <p>College: PICT, Pune</p>
        </body>
        </html>
    `);
});

app.get('/api/info', (req, res) => {
    res.json({
        service: "PaaS",
        platform: "Render",
        student: "Pranjali Kamble",
        rollNumber: "33323",
        message: "Application running successfully!",
        status: "Active"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
