export interface Reservation {
  idReservation: string;
  anneeUniversitaire?: string | null;
  estValide: boolean;
  cinEtudiants: number[];
}
