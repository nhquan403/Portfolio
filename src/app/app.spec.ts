import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
    it('shows routed pages inside the main landmark', () => {
        TestBed.configureTestingModule({ providers: [provideRouter([])] });

        const fixture = TestBed.createComponent(App);
        const element: HTMLElement = fixture.nativeElement;

        expect(element.querySelector('main router-outlet')).not.toBeNull();
    });
});
