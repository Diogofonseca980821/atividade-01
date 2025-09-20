const express = require ("express");
const app = express ()
const PORT = 8081 || 8082 || 3000;


const fs = require ("fs");
app.get("/usuarios" , (req , res ) => {

    try {
        
     const data = fs.readFileSync('usuarios.json', 'utf8');
    const usuarios = JSON.parse(data);
    
    res.status(200).json(usuarios);
  } catch (error) {
   
    console.error('Erro ao ler ou parsear o arquivo', error);
    res.status(500).json({ message: 'Erro interno no servidor' });
  }
});
app.listen(PORT , () =>{
    console.log(`servidor ouvindo na porta ${PORT}`);
});