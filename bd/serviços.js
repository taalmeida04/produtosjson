import { produtos } from "./bd.js";
function listarProdutos(){
    return produtos
}
function listarPorCategoria(categoria){
    return produtos.filter(produto =>
        produto.categoria === categoria
    )
}
// Buscar produto por ID
function buscarPorId(id){
    return produtos.find(produto => produto.id == id)
}
// Buscar produto por nome
function buscarPorNome(nome){
    return produtos.filter(produto =>
        produto.nome.toLowerCase().includes(nome.toLowerCase())
    )
}
// Produtos com quantidade menor que 10
function quantidadeMenor10(){
    return produtos.filter(produto => produto.quantidade < 10)
}
// Total de dinheiro em estoque
function dinheiroEstoque(){
    return produtos.reduce((total, produto) =>
        total + (produto.preco * produto.quantidade), 0
    )
}
// 5 itens com maior valor em estoque
function top5ValorEstoque(){
    return produtos
        .map(produto => ({
            ...produto,
            valorEstoque: produto.preco * produto.quantidade
        }))
        .sort((a, b) => b.valorEstoque - a.valorEstoque)
        .slice(0, 5)
}
// Item com maior valor em estoque
function maiorValorEstoque(){
    return produtos
        .map(produto => ({
            ...produto,
            valorEstoque: produto.preco * produto.quantidade
        }))
        .sort((a, b) => b.valorEstoque - a.valorEstoque)[0]
}
// Dinheiro por categoria
function dinheiroPorCategoria(){
    const categorias = {}
    produtos.forEach(produto => {
        const valor = produto.preco * produto.quantidade
        if(categorias[produto.categoria]){
            categorias[produto.categoria] += valor
        } else {
            categorias[produto.categoria] = valor
        }
    })
    return categorias
}
export {
    listarProdutos,
    listarPorCategoria,
    buscarPorId,
    buscarPorNome,
    quantidadeMenor10,
    dinheiroEstoque,
    top5ValorEstoque,
    maiorValorEstoque,
    dinheiroPorCategoria
}