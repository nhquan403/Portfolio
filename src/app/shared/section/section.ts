import { Component, input } from '@angular/core';

@Component({
    selector: 'app-section',
    host: { class: 'block scroll-mt-10' },
    template: `
        <section class="mx-auto max-w-7xl px-5 pt-20 md:pt-40">
            <h2 class="max-w-3xl text-4xl leading-none tracking-tighter md:text-6xl">
                {{ heading() }}
            </h2>
            <ng-content />
        </section>
    `,
})
export class Section {
    readonly heading = input.required<string>();
}
