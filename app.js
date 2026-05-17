import createError from 'http-errors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url'; // Necessário para simular o __dirname
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import session from 'express-session';
import flash from 'connect-flash';

// Import das rotas (precisa da extensão .js)
import indexRouter from './routes/index.js';
import usersRouter from './routes/users.js';

// Import da conexão do banco
import sequelize from './config/database.js';

const app = express();

// Configuração do __dirname (no ESM ele não existe por padrão)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 } // Corrigido de 'cooke' para 'cookie'
}));

app.use(flash());

app.use((req, res, next) => {
  res.locals.messages = req.flash();
  res.locals.user     = req.session.user; // null
  res.locals.title    = 'Recipe Master';
  next();
});

app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

// Autenticação do banco
sequelize.authenticate()
  .then(() => console.log('DB OK!'))
  .catch((err) => console.log('Erro ao conectar com DB: ', err));

export default app;