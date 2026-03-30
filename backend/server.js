const express = require('express');
const cors = require('cors');
const { graves, cemeteries } = require('./data/graves');

const app = express();
app.use(cors());

app.get('/search', (req, res) => {
  const { graveId, cemetery } = req.query;

  const filtered = graves.filter(g => {
    const matchId = graveId ? g.graveId === Number(graveId) : true;
    const matchCemetery = cemetery ? g.cemetery.toLowerCase() === cemetery.toLowerCase() : true;
    return matchId && matchCemetery;
  });

  // Fix: find the cemetery key case-insensitively
  const cemeteryKey = cemetery
    ? Object.keys(cemeteries).find(k => k.toLowerCase() === cemetery.toLowerCase())
    : null;

    if (cemetery && !cemeteryKey) {
    return res.status(400).json({ error: 'Unesite ispravan naziv groblja' });
    }

  const center = cemeteryKey ? cemeteries[cemeteryKey] : null;

  res.json({ graves: filtered, center });
});

app.listen(3000, () => console.log('Server running on port 3000'));