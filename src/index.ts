// const express = require("express"); Sintaxis CommonJS, para usar esta sintaxis, en el package.json se debe agregar "type": "commonjs"

import express from "express"; //Sintaxis ESM

const app = express();

//Routing

app.get(
    '/', (req, res) => {
    res.send( "Hola mundo en express / typescript")
    }
);

const port = process.env.PORT || 4000;


app.listen(port, () =>{
    console.log("Servidor funcionando en el puerto", port)
})