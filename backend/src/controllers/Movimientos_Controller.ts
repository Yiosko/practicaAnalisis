import { Movimientos } from "../models/Movimientos_Model";
import { leerMovimientos, guardarMovimientos } from "../utils/fileStorage";
import { randomUUID } from "crypto";

export async function mostrarMovimientos () {
    return await leerMovimientos();
}

export async function agregarMovimiento(
    tipo: "Ingreso" | "Gasto",
    description: string,
    valor: number
) {
    const movimientos = await leerMovimientos();

    const nuevo: Movimientos = {
        id: randomUUID(),
        tipo,
        description,
        valor,
        fecha: new Date().toISOString(),
    }

    movimientos.push(nuevo)
    await guardarMovimientos(movimientos);
    return nuevo;
}

export async function eliminarMovimiento(id: string) {
    const movimientos = await leerMovimientos();
    const nuevos =  movimientos.filter((m) => m.id !== id);
    await guardarMovimientos(nuevos);

    return movimientos.length !== nuevos.length; // si no cambia es porque no existe ese movimiento
}

export async function obtenerResumen() {
    const movimiento = await leerMovimientos();

    const ingresado = movimiento
                    .filter((m) => m.tipo === "Ingreso")
                    .reduce((sum, m) => sum + m.valor, 0);

    const gastado  = movimiento
                    .filter((m) => m.tipo === 'Gasto')
                    .reduce((sum, m) => sum + m.valor, 0);

    return {
        totalIngreso: ingresado,
        totalGastado: gastado,
        balance: ingresado - gastado,
    }
}