import { Component } from '@angular/core';
import { JOBS } from '../../content/jobs';
import { PROFILE } from '../../content/profile';
import { TrackSection } from '../../core/active-section/track-section';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { Section } from '../../shared/section/section';

@Component({
    selector: 'app-home',
    imports: [Hero, Section, TrackSection, Experience],
    template: `
        <app-hero id="top" appTrackSection [profile]="profile" />
        <app-section
            id="work"
            heading="Products people rely on during a working day"
            appTrackSection
            class="min-h-svh"
        />
        <app-section
            id="experience"
            heading="Five teams, from admin screens to healthcare services"
            appTrackSection
        >
            <app-experience [jobs]="jobs" />
        </app-section>
        <app-section
            id="skills"
            heading="The tools I reach for"
            appTrackSection
            class="min-h-svh"
        />
        <app-section
            id="certificates"
            heading="Certified in cloud and AI"
            appTrackSection
            class="min-h-svh"
        />
        <app-section
            id="approach"
            heading="How I work with a team"
            appTrackSection
            class="min-h-svh"
        />
        <app-section id="contact" heading="Let's talk" appTrackSection class="min-h-svh" />
    `,
})
export class Home {
    protected readonly profile = PROFILE;
    protected readonly jobs = JOBS;
}
