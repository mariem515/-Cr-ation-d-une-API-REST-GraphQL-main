const express = require('express');
const bodyParser = require('body-parser');

const userRoutes = require('./routes/userRoutes');
const deviceRoutes = require('./routes/deviceRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/users', userRoutes);
app.use('/devices', deviceRoutes);

app.get('/', (req, res) => {
  res.send('API RxDB OK 🚀');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});