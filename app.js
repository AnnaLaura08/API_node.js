const express = require('express');
const app = express();
const filmesRoutes = require('./routes/filmesRoutes');

app.use(express.json());

app.use('/filmes', filmesRoutes);

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/filmes');
});