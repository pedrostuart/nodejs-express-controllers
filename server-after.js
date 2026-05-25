import express from "express"
import chalk from "chalk"
//Importando Listar produtos daquele outro arquivo
import { listarProdutos } from "./controllers/productsControllers.js"
const app = express()
app.use(express.json())

app.get("/produtos", listarProdutos) //não preciso do req e do res porque na função já tem isso

app.listen(3000, ()=>{
    console.log(chalk.green.bold("http://localhost:3000"))
})
