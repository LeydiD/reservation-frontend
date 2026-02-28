import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';
import type { Reserva } from '../../models/reserva.model';

@Component({
  selector: 'app-reservas-list',
  templateUrl: './reservas-list.component.html',
  styleUrl: './reservas-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
})
export class ReservasListComponent {
  private readonly reservaService = inject(ReservaService);

  reservas = signal<Reserva[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  cancelandoId = signal<number | null>(null);

  constructor() {
    this.loadReservas();
  }

  loadReservas(): void {
    this.loading.set(true);
    this.error.set(null);
    this.reservaService.obtenerTodas().subscribe({
      next: (data) => {
        this.reservas.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Error al cargar las reservas');
        this.loading.set(false);
      },
    });
  }

  onCancelar(reserva: Reserva): void {
    this.cancelandoId.set(reserva.id);
    this.reservaService.cancelar(reserva.id).subscribe({
      next: () => {
        this.reservas.update((list) =>
          list.filter((r) => r.id !== reserva.id)
        );
        this.cancelandoId.set(null);
      },
      error: (err) => {
        this.error.set(err?.message ?? 'Error al cancelar la reserva');
        this.cancelandoId.set(null);
      },
    });
  }
}
