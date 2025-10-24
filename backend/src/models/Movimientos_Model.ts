export type TipoMovimiento = "Ingreso" | "Gasto";

export interface Movimientos  {
    id: string,
    tipo: TipoMovimiento,
    description: string,
    valor: number,
    fecha: string
}