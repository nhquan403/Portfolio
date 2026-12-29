import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { NAVIGATION } from './content/navigation';

describe('routes', () => {
    it('opens a home page with a section for every menu link', async () => {
        TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
        const harness = await RouterTestingHarness.create('/');
        const page = harness.routeNativeElement;

        const missing = NAVIGATION.filter((item) => !page?.querySelector(`#${item.id}`));

        expect(missing).toEqual([]);
    });
});
