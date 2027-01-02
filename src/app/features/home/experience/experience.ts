import { Component, input } from '@angular/core';
import { Job } from '../../../content/jobs';
import { JobCard } from './job-card/job-card';

@Component({
    selector: 'app-experience',
    imports: [JobCard],
    templateUrl: './experience.html',
})
export class Experience {
    readonly jobs = input.required<readonly Job[]>();
}
