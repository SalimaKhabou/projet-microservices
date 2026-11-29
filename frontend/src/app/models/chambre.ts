export type TypeChambre = 'SIMPLE' | 'DOUBLE' | 'TRIPLE';

export interface Chambre {
  idChambre?: number;
  numeroChambre: number;
  typeChambre: TypeChambre;
}
