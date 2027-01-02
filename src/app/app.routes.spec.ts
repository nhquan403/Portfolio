import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { NAVIGATION } from './content/navigation';
import { ActiveSection } from './core/active-section/active-section';

describe('routes', () => {
    it('opens a home page with a section for every menu link', async () => {
        TestBed.configureTestingModule({
            providers: [
                provideRouter(routes),
                { provide: ActiveSection, useValue: { track: vi.fn(), untrack: vi.fn() } },
            ],
        });
        const harness = await RouterTestingHarness.create('/');
        const page = harness.routeNativeElement;

        const missing = NAVIGATION.filter((item) => !page?.querySelector(`#${item.id}`));

        expect(missing).toEqual([]);
    });
});
