import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ActiveSection {
    private readonly current = signal('');
    private observer?: IntersectionObserver;

    readonly id = this.current.asReadonly();

    track(section: Element): void {
        this.observer ??= new IntersectionObserver((entries) => this.update(entries), {
            rootMargin: '-50% 0px',
        });
        this.observer.observe(section);
    }

    untrack(section: Element): void {
        this.observer?.unobserve(section);

        if (this.current() === section.id) {
            this.current.set('');
        }
    }

    private update(entries: IntersectionObserverEntry[]): void {
        const entry = entries.find((item) => item.isIntersecting);

        if (entry) {
            this.current.set(entry.target.id);
        }
    }
}
