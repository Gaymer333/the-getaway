require('dotenv').config();

const express = require('express');
const http = require('http');
const cors = require('cors');

const authRouter = require('./routes/auth');

const app = express();
app.use(cors());
const server = http.createServer(app);

const port = process.env.port || 4000;

server.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

app.use('/auth', authRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
})

app.use((req, res) => res.status(404).json({ message: 'Here be dragons' }));

