const express = require('express');
const app = express();
const port = process.env.PORT || 5000;


app.get('/api/ping', (req, res) => res.json({ pong: true }));


app.listen(port, () => console.log(`Server listening on port ${port}`));
