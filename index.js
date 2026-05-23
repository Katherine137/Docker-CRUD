const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(bodyParser.json());

const conexion = mysql.createPool({
    host:'mysql',
    user:'root',
    password:'password',
    database:'base_empleados'
});

app.get('/empleados',(req,res)=>{

    conexion.query(
        'SELECT * FROM empleados',
        (error,resultado)=>{

            if(error){

                res.status(500).json(error);

            }else{

                res.json(resultado);

            }

        }
    );

});

app.listen(3000,()=>{

    console.log('Servidor corriendo en puerto 3000');

});