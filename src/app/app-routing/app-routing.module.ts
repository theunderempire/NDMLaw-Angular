import { NgModule } from '@angular/core';
import {CommonModule} from '@angular/common';
import {CivilLitigationComponent} from '../civil-litigation/civil-litigation.component';
import {CustodyComponent} from '../custody/custody.component';
import {DivorceComponent} from '../divorce/divorce.component';
import {PageLinkService} from '../page-link.service';
import {RouterModule} from '@angular/router';
import {ContactComponent} from '../pages/contact/contact.component';
import {HomeComponent} from '../pages/home/home.component';
import {NickMermigesComponent} from '../pages/nick-mermiges/nick-mermiges.component';
import {PersonalInjuryComponent} from '../personal-injury/personal-injury.component';

const routes = [
    {
        path: '',
        pathMatch: 'full',
        component: HomeComponent,
    },
    {
        path: PageLinkService.getPageLink('contact'),
        component: ContactComponent
    },
    {
        path: PageLinkService.getPageLink('nick_mermiges'),
        component: NickMermigesComponent
    },
    {
        path: PageLinkService.getPageLink('divorce'),
        component: DivorceComponent
    },
    {
        path: PageLinkService.getPageLink('custody'),
        component: CustodyComponent
    },
    {
        path: PageLinkService.getPageLink('personal'),
        component: PersonalInjuryComponent
    },
    {
        path: PageLinkService.getPageLink('civil'),
        component: CivilLitigationComponent
    },
    {
        path: '**',
        component: HomeComponent
    }
];

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forRoot(routes)
    ],
    exports: [
        RouterModule
    ],
    declarations: []
})
export class AppRoutingModule { }
