import { TestBed } from '@angular/core/testing';
import { PROFILE } from '../../../content/profile';
import { Hero } from './hero';

describe('Hero', () => {
    it('shows every fact from the profile', async () => {
        const fixture = TestBed.createComponent(Hero);
        fixture.componentRef.setInput('profile', PROFILE);
        await fixture.whenStable();

        const element: HTMLElement = fixture.nativeElement;
        const values = Array.from(element.querySelectorAll('dd'), (dd) => dd.textContent);

        expect(values).toEqual(PROFILE.facts.map((fact) => fact.value));
    });
});
