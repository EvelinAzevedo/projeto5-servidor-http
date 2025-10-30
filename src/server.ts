import {createServer} from "node:http"



const server = createServer((req,res) => {
    res.end("Olá, tá funcionando!")
})

server.close(() => {
  console.log("Servidor encerrado.")
})

export default server
