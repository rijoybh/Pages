const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const DATA_FILE = path.join(__dirname, 'thoughts.json');
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

function readThoughts() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

function writeThoughts(thoughts) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(thoughts, null, 2));
}

app.get('/api/thoughts', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  let thoughts = readThoughts();
  if (q) {
    thoughts = thoughts.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.message.toLowerCase().includes(q)
    );
  }
  res.json(thoughts);
});

app.post('/api/thoughts', (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: 'Name and message are required.' });
  }
  const trimmedName = String(name).trim().slice(0, 50);
  const trimmedMessage = String(message).trim().slice(0, 1000);
  if (!trimmedName || !trimmedMessage) {
    return res.status(400).json({ error: 'Name and message cannot be empty.' });
  }
  const thoughts = readThoughts();
  const thought = {
    id: Date.now(),
    name: trimmedName,
    message: trimmedMessage,
    postedAt: new Date().toISOString()
  };
  thoughts.unshift(thought);
  writeThoughts(thoughts);
  res.status(201).json(thought);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
