// 1. Función asíncrona que recibe producto y cliente.
async function verificarStock(producto, cliente) {
    return new Promise((resolve, reject) => {

        // 2. Creo una setTimeout de 1 segundo dentro de la promesa 
        setTimeout(() => {
            if (producto === 'CAMISETA') {
                resolve(`✅ Pedido de Camiseta confirmado para ${cliente}`);
            } else if (producto === 'GUITARRA') {
                reject(new Error(`🚨 Guitarras agotadas, lo sentimos ${cliente}`));
            } else if (producto === 'VINILO') {
                const probabilidad = Math.random();
                if (probabilidad > 0.5) {
                    resolve(`✅ Vinilo confirmado para ${cliente}`);
                } else {
                    reject(new Error(`🚨 Vinilo agotado, lo sentimos ${cliente}`));
                }
            }
        }, 1000);
    });
}
      
export default verificarStock;
      
    