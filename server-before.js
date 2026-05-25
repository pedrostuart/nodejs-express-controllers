import express from "express"//Importando express pro codigo
import chalk from "chalk"//Importando chalk pro codigo
const app = express() // Pegando todas as funções do express pra const APP
app.use(express.json()) 

app.get("/produtos", (req, res)=>{
    const produtos = [
        {id:1, nome:"Notebook", preco: 5000},
        {id:2, nome:"Mouse", preco: 120},
        {id:3, nome:"Teclado", preco: 250},
        {id:4, nome:"Monitor", preco: 900},
        {id:5, nome:"Headset", preco: 300}
    ]
    res.json(produtos)//Exibindo a lista em JSON

})

app.listen(3000, ()=>{
    console.log(chalk.green.bold("http://localhost:3000"))
})


