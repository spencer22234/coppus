const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const UPGRADER_API_KEY = process.env.UPGRADER_API_KEY;

app.post('/upgrader', async (req, res) => {
  try {
    const { from, to } = req.body;
    
    const response = await fetch('https://api.upgrader.com/affiliate/creator/get-stats', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Origin': 'https://upgrader.com',
        'Referer': 'https://upgrader.com/',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Cache-Control': 'no-cache',
        'Pragma': 'no-cache',
      },
      body: JSON.stringify({
        apikey: UPGRADER_API_KEY,
        from,
        to,
      }),
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});
