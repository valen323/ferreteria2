const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let productos = [];


app.get('/productos', (req, res) => {
res.json(productos);
});

app.post('/productos', (req, res) => {
const { idProducto, codigo, nombre, categoria, precio, cantidad } = req.body;

if (!idProducto) {
    return res.status(400).json({ error: 'idProducto es obligatorio' });
}

const existe = productos.find(p => p.idProducto === idProducto);
if (existe) {
    return res.status(400).json({ error: 'El producto ya existe' });
}

const nuevoProducto = { idProducto, codigo, nombre, categoria, precio, cantidad };
productos.push(nuevoProducto);

console.log('Producto creado:', nuevoProducto);

res.status(201).json(nuevoProducto);
});


app.put('/productos/:id', (req, res) => {
const id = req.params.id;
const { codigo, nombre, categoria, precio, cantidad } = req.body;

const productoIndex = productos.findIndex(p => p.idProducto === id);
if (productoIndex === -1) {
return res.status(404).json({ error: 'Producto no encontrado' });
}


if (codigo !== undefined) productos[productoIndex].codigo = codigo;
if (nombre !== undefined) productos[productoIndex].nombre = nombre;
if (categoria !== undefined) productos[productoIndex].categoria = categoria;
if (precio !== undefined) productos[productoIndex].precio = precio;
if (cantidad !== undefined) productos[productoIndex].cantidad = cantidad;

console.log('Producto actualizado:', productos[productoIndex]);
res.json(productos[productoIndex]);
});


app.delete('/productos/:id', (req, res) => {
const id = req.params.id;

const productoIndex = productos.findIndex(p => p.idProducto === id);
if (productoIndex === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
}

const eliminado = productos.splice(productoIndex, 1)[0];
console.log('Producto eliminado:', eliminado);
res.json({ mensaje: 'Producto eliminado correctamente', eliminado });
});


app.get('/productos/:id', (req, res) => {
const id = req.params.id;
const producto = productos.find(p => p.idProducto === id);
if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
res.json(producto);
});

const PORT = 7000;
app.listen(PORT, () => {
console.log(`Servidor escuchando en http://localhost:${PORT}/productos`);
});
