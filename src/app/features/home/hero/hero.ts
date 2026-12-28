import { Component, input } from '@angular/core';
import { Profile } from '../../../content/profile';
import { Button } from '../../../shared/button/button';

@Component({
    selector: 'app-hero',
    imports: [Button],
    templateUrl: './hero.html',
})
export class Hero {
    readonly profile = input.required<Profile>();
}
