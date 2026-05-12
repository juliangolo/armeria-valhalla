import fs from 'node:fs';
import { EventEmitter } from 'node:events';

const cajaFuerte = new EventEmitter();

const flujoVentas = fs.createWriteStream('ventas.log', { flags: 'a' });
const flujoPerdidas = fs.createWriteStream('perdidas.log', { flags: 'a' });

cajaFuerte.on('cobro_ok', (cliente, producto) => {
    const texto = (`[$$$ VENTA] - ${cliente} compró: ${producto}\n`);
    const textoBuffer = Buffer.from(texto, 'utf-8');
    flujoVentas.write(textoBuffer);
});

cajaFuerte.on('venta_perdida', (cliente, producto) => {
    const texto = (`[CERO STOCK] - Se perdió la venta de ${producto} para ${cliente}\n`);
    const textoBuffer = Buffer.from(texto, 'utf-8');
    flujoPerdidas.write(textoBuffer);
});

export default cajaFuerte;

