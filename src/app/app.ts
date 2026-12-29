import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './core/footer/footer';
import { Header } from './core/header/header';

@Component({
    selector: 'app-root',
    imports: [Footer, Header, RouterOutlet],
    template: `
        <a
            class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-20 focus:rounded-full focus:bg-link focus:px-6 focus:py-3 focus:text-night"
            href="#content"
            >Skip to content</a
        >
        <app-header />
        <main id="content" class="outline-none" tabindex="-1">
            <router-outlet />
        </main>
        <app-footer />
    `,
})
export class App {}
