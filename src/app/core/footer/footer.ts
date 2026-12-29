import { Component } from '@angular/core';
import { PROFILE } from '../../content/profile';

@Component({
    selector: 'app-footer',
    template: `
        <footer class="grid h-14 place-items-center border-t border-line px-5 text-sm text-soft">
            © {{ year }} {{ name }}. All rights reserved.
        </footer>
    `,
})
export class Footer {
    protected readonly name = PROFILE.name;
    protected readonly year = new Date().getFullYear();
}
