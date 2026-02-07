module.exports = (req, res, next) => {
  let data = '';

  req.on('data', chunk => {
    data += chunk;
  });

  req.on('end', () => {
    try {
      req.body = data ? JSON.parse(data) : {};
      next();
    } catch (e) {
      next(e);
    }
  });
};
