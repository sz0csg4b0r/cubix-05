const express = require('express');
const session = require('express-session');
require('dotenv').config();
const app = express();

app.set('view engine', 'ejs');

app.use(session({
  secret: 'MbjcMUggDYoSROsbuzP3hw==',
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 1000 * 60 * 5 }
}));

app.get('/', (req, res) => {
  if (req.session.counter === undefined) {
    req.session.counter = 0;
  }
  res.render('index', {
    sessionId: req.sessionID,
    counter: req.session.counter
  });
});

app.post('/increment', (req, res) => {
  req.session.counter = (req.session.counter || 0) + 1;
  res.redirect('/');
});

app.post('/new-session', (req, res) => {
  req.session.regenerate((err) => {
    if (err) {
      return res.status(500).send('Hiba történt az új session létrehozásakor.');
    }
    res.redirect('/');
  });
});

app.listen(process.env.PORT, () => {
  console.log(`A szerver fut: http://localhost:${process.env.PORT}`);
});