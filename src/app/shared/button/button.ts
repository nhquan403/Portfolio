import { Directive, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary';

@Directive({
    selector: 'a[appButton], button[appButton]',
    host: {
        class: 'inline-flex h-12 items-center rounded-full px-6 font-medium transition-colors',
        '[class]': 'colors()',
    },
})
export class Button {
    readonly variant = input<ButtonVariant>('primary');
    protected colors(): string {
        return this.variant() === 'primary'
            ? 'bg-ink text-night hover:bg-white'
            : 'bg-white/10 text-ink hover:bg-white/20';
    }
}
