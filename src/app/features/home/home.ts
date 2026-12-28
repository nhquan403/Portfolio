import { Component } from '@angular/core';
import { PROFILE } from '../../content/profile';
import { Hero } from './hero/hero';

@Component({
    selector: 'app-home',
    imports: [Hero],
    template: `<app-hero [profile]="profile" />`,
})
export class Home {
    protected readonly profile = PROFILE;
}
