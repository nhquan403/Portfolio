import { Component, inject } from '@angular/core';
import { NAVIGATION } from '../../content/navigation';

import { ActiveSection } from '../active-section/active-section';
@Component({
    selector: 'app-header',
    templateUrl: './header.html',
})
export class Header {
    protected readonly items = NAVIGATION;
    protected readonly activeId = inject(ActiveSection).id;
}
