import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { ActiveSection } from './active-section';

@Directive({ selector: '[appTrackSection]' })
export class TrackSection {
    constructor() {
        const activeSection = inject(ActiveSection);
        const section = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

        afterNextRender(() => activeSection.track(section));
        inject(DestroyRef).onDestroy(() => activeSection.untrack(section));
    }
}
