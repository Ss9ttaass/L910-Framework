const http = require('http');
const Router = require('./router');
const EventEmitter = require('events');

class App extends EventEmitter {
  constructor() {
    super();
    this.router = new Router();
    this.middlewares = [];
  }

  use(mw) {
    this.middlewares.push(mw);
  }

  addRoute(method, path, handler) {
    this.router.register(method, path, handler);
  }

  get(path, handler) {
    this.addRoute('GET', path, handler);
  }

  post(path, handler) {
    this.addRoute('POST', path, handler);
  }

  put(path, handler) {
    this.addRoute('PUT', path, handler);
  }

  patch(path, handler) {
    this.addRoute('PATCH', path, handler);
  }

  delete(path, handler) {
    this.addRoute('DELETE', path, handler);
  }

  listen(port, cb) {
    const server = http.createServer((req, res) => {
      let idx = 0;

      const next = (err) => {
        if (err) {
          this.emit('error', err, req, res);
          return;
        }
        if (idx < this.middlewares.length) {
          this.middlewares[idx++](req, res, next);
        } else {
          this.router.handle(req, res);
        }
      };

      next();
    });

    server.listen(port, cb);
  }
}

module.exports = App;