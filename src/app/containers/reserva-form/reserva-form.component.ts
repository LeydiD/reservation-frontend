import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ReservaService } from '../../services/reserva.service';
import { ToastComponent } from '../../components/toast/toast.component';

export const SERVICIOS = [
  'Corte de pelo',
  'Manicura',
  'Pedicura',
  'Masaje',
  'Depilación',
  'Coloración',
  'Tratamiento facial',
  'Peinado',
  'Barba',
] as const;

@Component({
  selector: 'app-reserva-form',
  templateUrl: './reserva-form.component.html',
  styleUrl: './reserva-form.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ToastComponent, RouterLink],
})
export class ReservaFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly reservaService = inject(ReservaService);
  private readonly router = inject(Router);

  readonly servicios = SERVICIOS;

  errorMessage = signal<string | null>(null);
  submitting = signal(false);

  form = this.fb.nonNullable.group({
    nombreCliente: ['', [Validators.required, Validators.minLength(2)]],
    fecha: ['', Validators.required],
    hora: ['', Validators.required],
    servicio: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.errorMessage.set(null);
    this.submitting.set(true);

    const { nombreCliente, fecha, hora, servicio } = this.form.getRawValue();

    this.reservaService
      .crear({
        customerName: nombreCliente,
        date: fecha,
        time: hora,
        service: servicio,
      })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.errorMessage.set(
            err?.error?.message ?? err?.message ?? 'Error al guardar la reserva'
          );
          this.submitting.set(false);
        },
      });
  }

  onToastDismissed(): void {
    this.errorMessage.set(null);
  }
}
