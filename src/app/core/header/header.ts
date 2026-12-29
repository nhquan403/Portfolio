import { Component } from '@angular/core';
import { NAVIGATION } from '../../content/navigation';

@Component({
    selector: 'app-header',
    templateUrl: './header.html',
})
export class Header {
    protected readonly items = NAVIGATION;
}
