export type ReservaStatus = 'ACTIVE' | 'CANCELLED';

export interface Reserva {
  id: number;
  customerName: string;
  date: string;
  time: string;
  service: string;
  status: ReservaStatus;
}

export interface CrearReservaDto {
  customerName: string;
  date: string;
  time: string;
  service: string;
}
