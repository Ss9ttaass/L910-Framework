const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, '../../data/streamers.json');

const read = () => JSON.parse(fs.readFileSync(file));
const write = (data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

module.exports = (app) => {
  app.get('/streamers', (req, res) => {
    res.end(JSON.stringify(read()));
  });

  app.get('/streamers/:id', (req, res) => {
    const data = read();
    const item = data.find(s => s.id == req.params.id);
    res.end(JSON.stringify(item || null));
  });

  app.post('/streamers', (req, res) => {
    const data = read();
    const newItem = { id: Date.now(), ...req.body };
    data.push(newItem);
    write(data);
    res.end(JSON.stringify(newItem));
  });

  app.put('/streamers/:id', (req, res) => {
    const data = read().map(s =>
      s.id == req.params.id ? { ...req.body, id: s.id } : s
    );
    write(data);
    res.end('Updated');
  });

  app.patch('/streamers/:id', (req, res) => {
    const data = read().map(s =>
      s.id == req.params.id ? { ...s, ...req.body } : s
    );
    write(data);
    res.end('Patched');
  });

  app.delete('/streamers/:id', (req, res) => {
    write(read().filter(s => s.id != req.params.id));
    res.end('Deleted');
  });
};