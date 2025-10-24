"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.leerMovimientos = leerMovimientos;
exports.guardarMovimientos = guardarMovimientos;
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const dataFile = path_1.default.join(__dirname, '../../data/movimientos.json'); //path: USURIO/diego/desktop/Teamo.txt || dir Teamo.txt -- list doc
async function leerMovimientos() {
    try {
        const data = await fs_1.promises.readFile(dataFile, 'utf-8');
        return JSON.parse(data);
    }
    catch {
        return [];
    }
}
async function guardarMovimientos(Movimientos) {
    await fs_1.promises.writeFile(dataFile, JSON.stringify(Movimientos, null, 2), 'utf-8');
}
//# sourceMappingURL=fileStorage.js.map