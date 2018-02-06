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
import {ResourcesComponent} from '../resources/resources.component';

const linkService = new PageLinkService();

const routes = [
    {
        path: '',
        pathMatch: 'full',
        component: HomeComponent,
    },
    {
        path: linkService.getPageLink('contact'),
        component: ContactComponent
    },
    {
        path: linkService.getPageLink('nick_mermiges'),
        component: NickMermigesComponent
    },
    {
        path: linkService.getPageLink('divorce'),
        component: DivorceComponent
    },
    {
        path: linkService.getPageLink('custody'),
        component: CustodyComponent
    },
    {
        path: linkService.getPageLink('personal'),
        component: PersonalInjuryComponent
    },
    {
        path: linkService.getPageLink('civil'),
        component: CivilLitigationComponent
    },
    {
        path: linkService.getPageLink('resources'),
        component: ResourcesComponent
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
