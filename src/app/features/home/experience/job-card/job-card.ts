import { Component, input } from '@angular/core';
import { Job } from '../../../../content/jobs';

@Component({
    selector: 'app-job-card',
    templateUrl: './job-card.html',
})
export class JobCard {
    readonly job = input.required<Job>();
}
