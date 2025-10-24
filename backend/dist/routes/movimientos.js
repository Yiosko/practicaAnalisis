"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.movimientosRouter = movimientosRouter;
const Movimientos_Controller_1 = require("../controllers/Movimientos_Controller");
async function movimientosRouter(req, res) {
    const { method, url } = req;
    if (url === "/movimientos" && method === 'GET') {
        const data = await (0, Movimientos_Controller_1.mostrarMovimientos)();
        res.writeHead(200, { 'content-Type': 'application/json' });
        res.end(JSON.stringify(data));
        return;
    }
    if (url === "/movimientos" && method === 'POST') {
        let body = "";
        req.on("data", (chunk) => body += chunk);
        req.on("end", async () => {
            try {
                const { tipo, description, valor } = JSON.parse(body);
                const nuevo = await (0, Movimientos_Controller_1.agregarMovimiento)(tipo, description, valor);
                res.writeHead(200, { 'Content-Type': "application/json" });
                res.end(JSON.stringify(nuevo));
            }
            catch (error) {
                res.writeHead(400);
                res.end(JSON.stringify({ error: "Datos incorrectos." }));
            }
        });
        return;
    }
    if (url?.startsWith("/movimientos/") && method === "DELETE") {
        const id = url.split("/")[2];
        if (!id) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: "ID no proporcionado" }));
            return;
        }
        const ok = await (0, Movimientos_Controller_1.eliminarMovimiento)(id);
        res.writeHead(ok ? 200 : 400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ eliminado: ok }));
        return;
    }
    if (url === '/resumen' && method === 'GET') {
        const resumen = await (0, Movimientos_Controller_1.obtenerResumen)();
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(resumen));
        return;
    }
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'No se encotro la URL.' }));
}
//# sourceMappingURL=movimientos.js.map