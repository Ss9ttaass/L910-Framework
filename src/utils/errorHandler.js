module.exports = (err, req, res) => {
  console.error('ERROR:', err.message);

  res.statusCode = 500;
  res.setHeader('Content-Type', 'application/json');

  res.end(JSON.stringify({
    error: 'Internal Server Error',
    message: err.message
  }));
};