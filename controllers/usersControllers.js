export function listarUsuarios(req, res){
    const usuarios = [
    {id:1, nome:"Pedro", idade:17},
    {id:2, nome:"Maria", idade:22},
    {id:3, nome:"João", idade:19},
    {id:4, nome:"Ana", idade:25},
    {id:5, nome:"Carlos", idade:30}
    ]
    res.json(usuarios)
}
