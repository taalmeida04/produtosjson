import express from 'express'
import {
  listarProdutos,
  listarPorCategoria,
  buscarPorId,
  buscarPorNome,
  quantidadeMenor10,
  dinheiroEstoque,
  top5ValorEstoque,
  maiorValorEstoque,
  dinheiroPorCategoria
} from './bd//serviços.js'
const app = express()
app.get('/', (req, res) => {
  res.send('Hello World')
})
// Listar todos os produtos
app.get('/produtos', (req, res) => {
  res.json(listarProdutos())
})
// Listar por categoria
app.get('/produtosCategoria/:categoria', (req, res) => {
  const { categoria } = req.params
  res.json(listarPorCategoria(categoria))
})
// Buscar por ID
app.get('/produto/id/:id', (req, res) => {
  const { id } = req.params
  res.json(buscarPorId(id))
})
// Buscar por nome
app.get('/produto/nome/:nome', (req, res) => {
  const { nome } = req.params
  res.json(buscarPorNome(nome))
})
// Quantidade menor que 10
app.get('/estoque/menor10', (req, res) => {
  res.json(quantidadeMenor10())
})
// Dinheiro total em estoque
app.get('/estoque/total', (req, res) => {
  res.json(dinheiroEstoque())
})
// Top 5 maiores valores em estoque
app.get('/estoque/top5', (req, res) => {
  res.json(top5ValorEstoque())
})
// Produto com maior valor em estoque
app.get('/estoque/maior', (req, res) => {
  res.json(maiorValorEstoque())
})
// Dinheiro por categoria
app.get('/estoque/categorias', (req, res) => {
  res.json(dinheiroPorCategoria())
})
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
