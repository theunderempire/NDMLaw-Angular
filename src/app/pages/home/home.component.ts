import {Component, OnInit, ViewEncapsulation} from '@angular/core';
import {PageLinkService} from '../../page-link.service';
import {AboutItem} from '../../about-item';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class HomeComponent implements OnInit {
    aboutItems: AboutItem[];
    nickHero: string;
    linkService: any;

    constructor() {
        this.linkService = PageLinkService.getPageLink;
        const imageBase = 'assets/images/';
        this.nickHero = imageBase + 'img_hero.png';
        this.aboutItems = [
            new AboutItem('Divorce', imageBase + 'img_family_law.png', 'divorce'),
            new AboutItem('Custody', imageBase + 'img_custody.png', 'custody'),
            new AboutItem('Personal Injury', imageBase + 'img_personal_injury.png', 'personal'),
            new AboutItem('Civil Litigation', imageBase + 'img_civil_litigation.png', 'civil')
        ];
    }

    /**
     * Returns a page uri from page name
     * @param {string} page
     * @return {any}
     */
    getPageLink(page: string) {
        return this.linkService(page);
    }

    ngOnInit() {}
}
