import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {Link} from '../link';

@Component({
    selector: 'app-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    encapsulation: ViewEncapsulation.None
})c
export class NavigationComponent implements OnInit {
    links: Link[];

    constructor() {
        const hrefBase = 'page/';

        this.links = [
            new Link('Who We Are', hrefBase + 'nick_mermiges'),
            new Link('What We Practice', '0', [
                new Link('Divorce', hrefBase + 'divorce/'),
                new Link('Custody', hrefBase + 'custody/'),
                new Link('Personal Injury', hrefBase + 'personal/'),
                new Link('Civil Litigation', hrefBase + 'civil/'),
            ]),
            new Link('Resources', hrefBase + 'resources'),
            new Link('Contact', hrefBase + 'contact')
        ];
    }

    ngOnInit() {
    }
}
