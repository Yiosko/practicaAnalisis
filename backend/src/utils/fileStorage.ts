import { promises as fs } from "fs";
import { Movimientos } from "../models/Movimientos_Model";
import path from "path";

const dataFile = path.join(__dirname, '../../data/movimientos.json'); //path: USURIO/diego/desktop/Teamo.txt || dir Teamo.txt -- list doc

export async function leerMovimientos(): Promise<Movimientos[]> {
    try {
        const data = await fs.readFile(dataFile, 'utf-8');
        return JSON.parse(data) as Movimientos[];
    } catch  {
        return [];
    }
}

export async function guardarMovimientos(Movimientos: Movimientos[]) {
    await fs.writeFile(dataFile, JSON.stringify(Movimientos, null, 2), 'utf-8');
}