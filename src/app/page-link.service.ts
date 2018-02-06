import { Injectable } from '@angular/core';

@Injectable()
export class PageLinkService {
    /**
     * Returns the URI for a page
     * @param pageName
     * @return {string}
     */
    static getPageLink(pageName) {
        return 'page/' + pageName;
    }
}
