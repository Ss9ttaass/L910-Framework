const { parse } = require('url');

class Router {
  constructor() {
    this.routes = [];
  }

  register(method, path, handler) {
    const parts = path.split('/').filter(Boolean);
    this.routes.push({ method, parts, handler });
  }

  handle(req, res) {
    const { pathname } = parse(req.url);
    const urlParts = pathname.split('/').filter(Boolean);

    for (const route of this.routes) {
      if (route.method !== req.method) continue;
      if (route.parts.length !== urlParts.length) continue;

      const params = {};
      let match = true;

      route.parts.forEach((part, i) => {
        if (part.startsWith(':')) {
          params[part.slice(1)] = urlParts[i];
        } else if (part !== urlParts[i]) {
          match = false;
        }
      });

      if (match) {
        req.params = params;
        return route.handler(req, res);
      }
    }

    res.statusCode = 404;
    res.end('Not Found');
  }
}

module.exports = Router;