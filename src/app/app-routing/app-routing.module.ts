import { NgModule } from '@angular/core';
import {APP_BASE_HREF, CommonModule} from '@angular/common';
import {ContactComponent} from '../pages/contact/contact.component';

import {HomeComponent} from '../pages/home/home.component';
import {RouterModule, Routes} from '@angular/router';
import {NickMermigesComponent} from '../pages/nick-mermiges/nick-mermiges.component';

const pageBase = APP_BASE_HREF + '/page/';
const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
    },
    {
        path: pageBase + '/contact',
        component: ContactComponent
    },
    {
        path: pageBase + '/nick_mermiges',
        component: NickMermigesComponent
    },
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
