const express = require('express');

const pysakitRouter = require('./stops-qrcode-redirect');

const app = express();

app.get('/', (req, res) => {
  res.redirect(301, 'https://reittiopas.fi/');
});

app.use('/pysakit', pysakitRouter);

// Here's the list of all frontend services where we want to add trailing slash
// Includes also query params
app.get(/^\/(kuljettaja|julkaisin|kartta|linjakartta|jore-import)$/, (req, res) => {
  const queryStart = req.url.indexOf('?');
  const query = queryStart === -1 ? '' : req.url.slice(queryStart + 1);
  res.redirect(`${req.path}/${query ? `?${query}` : ''}`);
});

app.get('/health', (req, res) => {
  res.send('OK');
});

if (require.main === module) {
  app.listen(4000, () => {
    console.log('Listening at 4000'); // eslint-disable-line no-console
  });
}

module.exports = app;
