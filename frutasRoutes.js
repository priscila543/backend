const express = require('express');
const router = express.Router();

let frutas = [
  { id: 1, nome: "Maçã", preco: 2, quantidade: 5 },
  { id: 2, nome: "Banana", preco: 10, quantidade: 8 },
  { id: 3, nome: "Laranja", preco: 5, quantidade: 7 }
];

router.get('/', (req, res) => {
  res.json(frutas);
});

router.get('/:id', (req, res) => {
  const frutaId = parseInt(req.params.id);
  const fruta = frutas.find(f => f.id === frutaId);
  
  if (!fruta) {
    return res.status(404).send('Fruta não encontrada');
  }
  
  res.json(fruta);
});

router.post('/', (req, res) => {
  const { nome } = req.body;
  
  if (!nome) {
    return res.status(400).send('Nome da fruta é obrigatório');
  }

  const newFruta = {
    id: frutas.length + 1,
    nome
  };

  frutas.push(newFruta);
  res.status(201).json(newFruta);
});

router.put('/:id', (req, res) => {
  const frutaId = parseInt(req.params.id);
  const { nome } = req.body;

  const frutaIndex = frutas.findIndex(f => f.id === frutaId);
  
  if (frutaIndex === -1) {
    return res.status(404).send('Fruta não encontrada');
  }

  if (!nome) {
    return res.status(400).send('Nome da fruta é obrigatório');
  }

  frutas[frutaIndex].nome = nome;
  res.json(frutas[frutaIndex]);
});

router.delete('/:id', (req, res) => {
  const frutaId = parseInt(req.params.id);
  const frutaIndex = frutas.findIndex(f => f.id === frutaId);

  if (frutaIndex === -1) {
    return res.status(404).send('Fruta não encontrada');
  }

  const deletedFruta = frutas.splice(frutaIndex, 1);
  res.json(deletedFruta[0]); 
});

module.exports = router;
