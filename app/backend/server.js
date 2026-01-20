const express = require('express');
const cors = require('cors');
const produtos = require('./produtos');

const app = express();
const PORT = process.env.PORT || 3001;

// Habilitar CORS para todos os hosts
app.use(cors());

// Endpoint para obter todos os produtos
app.get('/products', (req, res) => {
  res.json(produtos);
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Acesse http://localhost:${PORT}/api/produtos para obter a lista de produtos`);
});
