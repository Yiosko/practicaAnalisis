import { Movimientos } from "../models/Movimientos_Model";
export declare function mostrarMovimientos(): Promise<Movimientos[]>;
export declare function agregarMovimiento(tipo: "Ingreso" | "Gasto", description: string, valor: number): Promise<Movimientos>;
export declare function eliminarMovimiento(id: string): Promise<boolean>;
export declare function obtenerResumen(): Promise<{
    totalIngreso: number;
    totalGastado: number;
    balance: number;
}>;
//# sourceMappingURL=Movimientos_Controller.d.ts.map