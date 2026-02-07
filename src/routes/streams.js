const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../../data/streams.json');

const readData = () =>
  JSON.parse(fs.readFileSync(filePath, 'utf-8'));

const writeData = (data) =>
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

module.exports = (app) => {

  // GET /streams
  app.get('/streams', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(readData()));
  });

  // GET /streams/:id
  app.get('/streams/:id', (req, res) => {
    const streams = readData();
    const stream = streams.find(s => s.id == req.params.id);

    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(stream || null));
  });

  // POST /streams
  app.post('/streams', (req, res) => {
    const streams = readData();

    const newStream = {
      id: Date.now(),
      ...req.body
    };

    streams.push(newStream);
    writeData(streams);

    res.end(JSON.stringify(newStream));
  });

  // PUT /streams/:id (полная замена)
  app.put('/streams/:id', (req, res) => {
    const streams = readData().map(s =>
      s.id == req.params.id
        ? { ...req.body, id: s.id }
        : s
    );

    writeData(streams);
    res.end('Stream updated');
  });

  // PATCH /streams/:id (частичное обновление, НЕ идемпотентен)
  app.patch('/streams/:id', (req, res) => {
    const streams = readData().map(s =>
      s.id == req.params.id
        ? { ...s, ...req.body }
        : s
    );

    writeData(streams);
    res.end('Stream patched');
  });

  // DELETE /streams/:id
  app.delete('/streams/:id', (req, res) => {
    const streams = readData().filter(
      s => s.id != req.params.id
    );

    writeData(streams);
    res.end('Stream deleted');
  });
};