const http = require('http');
require('dotenv').config();
const connectDB = require('./config/db');
const Expense = require('./models/Expense');

connectDB();

const server = http.createServer(async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    // Basic CORS headers to allow requests from the Vue frontend
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    // Handle preflight requests for CORS
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200);
        res.end(JSON.stringify({ message: 'Hello World' }));
    }

    // Get data to display
    else if (req.url === '/api/expenses' && req.method === 'GET') {
        try {
            const allAxpense = await Expense.find().sort({ expensedDate: -1 })
            res.writeHead(200);
            res.end(JSON.stringify(allAxpense));
        } catch (error) {
            res.writeHead(500)
            res.end(JSON.stringify({ message: 'Error fetching expenses', error: error.message }))
        }
    }

    // New route to handle saving expenses
    else if (req.url === '/api/expenses' && req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', async () => {
            try {
                const parsedBody = JSON.parse(body);
                const expense = new Expense(parsedBody);
                const savedExpense = await expense.save();

                res.writeHead(201);
                res.end(JSON.stringify(savedExpense));
            } catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Error saving expense', error: error.message }));
            }
        });
    }

    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Not Found' }));
    }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
