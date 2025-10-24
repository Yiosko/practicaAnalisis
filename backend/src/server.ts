import http from 'http';
import { movimientosRouter } from './routes/movimientos';

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if(req.method === 'OPTIONS'){
        res.writeHead(204);
        res.end();

        return;
    }

    movimientosRouter(req, res);
});

server.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
})