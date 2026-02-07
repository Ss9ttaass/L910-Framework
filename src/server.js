const App = require('./app');
const bodyParser = require('./middleware/bodyParser');
const errorHandler = require('./utils/errorHandler');

const app = new App();

// Middleware
app.use(bodyParser);

// Роуты
require('./routes/streamers')(app);
require('./routes/streams')(app);

//  Обработчик ошибок
app.on('error', errorHandler);

// Запуск сервера
app.listen(3000, () => {
  console.log('Server started on port 3000');
});