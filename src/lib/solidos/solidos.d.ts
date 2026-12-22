export type SolidId = 1 | 2 | 3 | 4;
export interface Light {
  x: number;
  y: number;
}
export declare function dibujarSolido(id: SolidId, luz?: Light, paso?: number): string;
