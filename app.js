const express = require('express');
const app = express();
const frutasRoutes = require('./frutasRoutes');

app.use(express.json());

app.use('/frutas', frutasRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
