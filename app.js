const express = require('express'); // Importa o express no projeto
const app = express (); // Instância do express

const PORT = 8081;








//SEMPRE A ÚLTIMA LINHA DO CÓDIGO!
app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});