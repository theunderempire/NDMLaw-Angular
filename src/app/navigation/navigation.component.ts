import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {Link} from '../link';
import {PageLinkService} from '../page-link.service';

@Component({
    selector: 'app-navigation',
    templateUrl: './navigation.component.html',
    styleUrls: ['./navigation.component.scss'],
    encapsulation: ViewEncapsulation.None
})
export class NavigationComponent implements OnInit {
    links: Link[];

    constructor() {
        this.links = [
            new Link('Who We Are', PageLinkService.getPageLink('nick_mermiges')),
            new Link('What We Practice', '0', [
                new Link('Divorce', PageLinkService.getPageLink('divorce')),
                new Link('Custody', PageLinkService.getPageLink('custody')),
                new Link('Personal Injury', PageLinkService.getPageLink('personal')),
                new Link('Civil Litigation', PageLinkService.getPageLink('civil')),
            ]),
            new Link('Resources', PageLinkService.getPageLink('resources')),
            new Link('Contact', PageLinkService.getPageLink('contact'))
        ];
    }

    ngOnInit() {
    }
}
