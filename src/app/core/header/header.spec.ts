import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NAVIGATION } from '../../content/navigation';
import { ActiveSection } from '../active-section/active-section';
import { Header } from './header';

describe('Header', () => {
    it('links to every section and marks the one in view', async () => {
        const activeSection = { id: signal('work') };
        TestBed.configureTestingModule({
            providers: [{ provide: ActiveSection, useValue: activeSection }],
        });

        const fixture = TestBed.createComponent(Header);
        await fixture.whenStable();

        const element: HTMLElement = fixture.nativeElement;
        const links = Array.from(element.querySelectorAll('a'));
        const current = element.querySelector('[aria-current="true"]');

        expect(links.map((link) => link.getAttribute('href'))).toEqual(
            NAVIGATION.map((item) => `#${item.id}`),
        );
        expect(current?.textContent).toBe('Work');
    });
});
