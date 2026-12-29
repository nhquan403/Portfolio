import { Component, input } from '@angular/core';
import { Profile } from '../../../content/profile';
import { Button } from '../../../shared/button/button';

@Component({
    selector: 'app-hero',
    imports: [Button],
    host: { class: 'block' },
    templateUrl: './hero.html',
})
export class Hero {
    readonly profile = input.required<Profile>();
}
