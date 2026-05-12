import fsp from 'node:fs/promises';
import express from 'express';
import verificarStock from './inventario.mjs';
import cajaFuerte from './registradora.mjs';

const app = express();
const PUERTO = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'pug');

app.get('/tienda', async (req, res) => {
    try {
        const venta = await fsp.readFile('ventas.log', 'utf-8');
        const perdida = await fsp.readFile('perdidas.log', 'utf-8');
        res.render('tienda', { logsVentas: venta, logsPerdidas: perdida });
    } catch (error) {
        res.render('tienda', { logsVentas: 'Esperando ventas...', logsPerdidas: 'Esperando perdidas...' });
    }
});

app.post('/comprar', async (req, res) => {
    const { producto, cliente } = req.body;
    try {
        await verificarStock(producto, cliente);
        cajaFuerte.emit('cobro_ok', cliente, producto);
        res.redirect('/tienda');
    } catch (error) {
        cajaFuerte.emit('venta_perdida', cliente, producto);
        res.redirect('/tienda');
    }
});

app.listen(PUERTO, () => {
    console.log(`Servidor escuchando en el puerto ${PUERTO}`);
});