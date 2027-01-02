import { TestBed } from '@angular/core/testing';
import { JOBS } from '../../../content/jobs';
import { Experience } from './experience';

describe('Experience', () => {
    it('shows a card for every company', async () => {
        const fixture = TestBed.createComponent(Experience);
        fixture.componentRef.setInput('jobs', JOBS);
        await fixture.whenStable();

        const element: HTMLElement = fixture.nativeElement;
        const companies = Array.from(element.querySelectorAll('h3'), (title) => title.textContent);

        expect(companies).toEqual(JOBS.map((job) => job.company));
    });
});
