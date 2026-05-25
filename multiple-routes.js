import express from "express"
import chalk from "chalk"
import { listarProdutos } from "./controllers/productsControllers.js"
import { listarUsuarios } from "./controllers/usersControllers.js"
const app = express()
app.use(express.json())

app.get("/produtos", listarProdutos)
app.get("/usuarios", listarUsuarios)
app.listen(3000, ()=>{
    console.log(chalk.green.bold("http://localhost:3000"))
})
