const http = require('http');
const fs = require('fs');
const path = require('path');

let lastPayload = null;

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.url === '/api/ask' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const data = JSON.parse(body || '{}');
            console.log("Received AI query from Raycast:", data.query);
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));

            // Simulate parsing and then "webhook" arriving 2 seconds later
            setTimeout(() => {
                try {
                    const payloadPath = path.join(__dirname, '..', 'jemmo_payload.json');
                    if (fs.existsSync(payloadPath)) {
                        console.log("Mocking webhook response with jemmo_payload.json...");
                        const payloadData = fs.readFileSync(payloadPath, 'utf8');
                        lastPayload = JSON.parse(payloadData);
                    } else {
                        console.log("Could not find jemmo_payload.json");
                    }
                } catch (err) {
                    console.error("Failed to read mock payload:", err);
                }
            }, 2000);
        });
    } else if (req.url === '/api/webhook' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                lastPayload = JSON.parse(body);
                console.log("Received webhook payload - " + (lastPayload?.talents?.length || 0) + " talents.");
            } catch (e) {
                console.log("Failed to parse webhook payload");
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));
        });
    } else if (req.url === '/api/results' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ results: lastPayload }));
    } else if (req.url === '/api/clear' && req.method === 'POST') {
        lastPayload = null;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true }));
    } else {
        res.writeHead(404);
        res.end();
    }
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Webhook server listening at http://localhost:${PORT}`);
    console.log(`Send POST to http://localhost:${PORT}/api/webhook to receive live events.`);
});
