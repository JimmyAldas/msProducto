const express = require('express');
const mysql = require('mysql2');
const port = 3000
const app = express();
app.use(express.json())


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'productodb'
});

db.connect((err) => {
    if(err) throw err;
    console.log('Mysql conectado exitoso');
});

// crear metod para guaradar
app.post('/product',(req, res) => {
    const{nombre,precio,fecha_registro} = req.body;
    const sql = 'insert into product (nombre,precio,fecha_registro) values (?,?,?)';
    db.query(sql,[nombre,precio,fecha_registro], (err, result)=> {
        if(err) throw err;
        res.status(201).send({id: result.insertId,nombre,precio,fecha_registro});
    });
});

// consultar todos los producto
app.get('/product',(req, res) => {
    const sql = 'SELECT * FROM product';
    db.query(sql, (err, result) => {
        if(err) throw err;
        res.send(result);
    });
});

// eliminar producto
app.delete('/product/:id',(req, res) =>{
    const {id} = req.params;
    const sql = 'delete from product where id = ?';
    db.query(sql,[id],(err, result) => {
        if(err) throw err;
        if (result.affectedRows===0) {
            return res.status(404).send('Prodcto no existe');
        }
        res.send('product eliminado exitosamente');
    });
});

// actualizar producto
app.put('/product/:id',(req, res) => {
    const {id} = req.params;
    const{nombre,precio,fecha_registro} = req.body;
    const sql = 'update product set nombre = ?, precio = ?, fecha_registro = ? where id = ? ';
    db.query(sql,[nombre,precio,fecha_registro,id], (err, result) => {
        if(err) throw err;
        if (result.affectedRows===0) {
            return res.status(404).send('Prodcto no existe');
        }
        res.send({id,nombre,precio,fecha_registro});
    });
});

//tarea
// crear un metodo de consulta por producto = id
// crear un metodo de consulta por precio entre 2000 y 3000


app.get('/', (req, res) => {
    res.send('Ms Producto in Process');
});


app.listen(port, () => {
    console.log('Server listening http://localhost/' + port);
});