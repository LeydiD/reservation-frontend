import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  effect,
} from '@angular/core';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent {
  message = input<string | null>(null);
  type = input<'error' | 'success' | 'info'>('error');
  autoDismissMs = input<number>(5000);

  dismissed = output<void>();

  constructor() {
    effect(() => {
      const msg = this.message();
      const ms = this.autoDismissMs();
      if (msg && ms > 0) {
        const id = setTimeout(() => this.dismissed.emit(), ms);
        return () => clearTimeout(id);
      }
      return undefined;
    });
  }

  onDismiss(): void {
    this.dismissed.emit();
  }
}
