module.exports = (req) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  return {
    pathname: url.pathname,
    query: Object.fromEntries(url.searchParams)
  };
};  