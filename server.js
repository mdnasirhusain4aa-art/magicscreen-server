const WebSocket = require('ws');

// Cloud apna port khud dega, warna 8080 use hoga
const PORT = process.env.PORT || 8080; 
const wss = new WebSocket.Server({ port: PORT });

console.log(`Cloud Delivery Boy is running on port ${PORT}`);

wss.on('connection', (ws) => {
    console.log('New device connected!');
    
    ws.on('message', (message) => {
        // Phone se jo photo aayegi, use website par bhej do
        wss.clients.forEach((client) => {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on('close', () => {
        console.log('Device disconnected');
    });
});