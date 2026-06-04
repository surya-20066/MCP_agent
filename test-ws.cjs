const WebSocket = require('ws');
const ws = new WebSocket('ws://localhost:3000/api/ws');

ws.on('open', () => {
    console.log('Connected');
    ws.send(JSON.stringify({ type: 'init', apiKey: process.env.GROQ_API_KEY }));
});

ws.on('message', (data) => {
    const msg = JSON.parse(data.toString());
    console.log('Received:', msg);
    if (msg.type === 'connected') {
        ws.send(JSON.stringify({ type: 'chat', content: 'What is 15 * 42?' }));
    }
    if (msg.type === 'message') {
        process.exit(0);
    }
});

ws.on('error', (err) => {
    console.error('Error:', err);
});
