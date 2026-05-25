export function listarProdutos(req, res){
    const produtos = [
        {id:1, nome:"Notebook", preco: 5000},
        {id:2, nome:"Mouse", preco: 120},
        {id:3, nome:"Teclado", preco: 250},
        {id:4, nome:"Monitor", preco: 900},
        {id:5, nome:"Headset", preco: 300}
    ]
    res.json(produtos)
}
//Exportando nossa função, module.exports ta pegando a function listarProdutos
