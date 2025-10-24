"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mostrarMovimientos = mostrarMovimientos;
exports.agregarMovimiento = agregarMovimiento;
exports.eliminarMovimiento = eliminarMovimiento;
exports.obtenerResumen = obtenerResumen;
const fileStorage_1 = require("../utils/fileStorage");
const crypto_1 = require("crypto");
async function mostrarMovimientos() {
    return await (0, fileStorage_1.leerMovimientos)();
}
async function agregarMovimiento(tipo, description, valor) {
    const movimientos = await (0, fileStorage_1.leerMovimientos)();
    const nuevo = {
        id: (0, crypto_1.randomUUID)(),
        tipo,
        description,
        valor,
        fecha: new Date().toISOString(),
    };
    movimientos.push(nuevo);
    await (0, fileStorage_1.guardarMovimientos)(movimientos);
    return nuevo;
}
async function eliminarMovimiento(id) {
    const movimientos = await (0, fileStorage_1.leerMovimientos)();
    const nuevos = movimientos.filter((m) => m.id !== id);
    await (0, fileStorage_1.guardarMovimientos)(nuevos);
    return movimientos.length !== nuevos.length; // si no cambia es porque no existe ese movimiento
}
async function obtenerResumen() {
    const movimiento = await (0, fileStorage_1.leerMovimientos)();
    const ingresado = movimiento
        .filter((m) => m.tipo === "Ingreso")
        .reduce((sum, m) => sum + m.valor, 0);
    const gastado = movimiento
        .filter((m) => m.tipo === 'Gasto')
        .reduce((sum, m) => sum + m.valor, 0);
    return {
        totalIngreso: ingresado,
        totalGastado: gastado,
        balance: ingresado - gastado,
    };
}
//# sourceMappingURL=Movimientos_Controller.js.map