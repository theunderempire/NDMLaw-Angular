import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ContactComponent} from '../pages/contact/contact.component';

import {HomeComponent} from '../pages/home/home.component';
import {RouterModule, Routes} from '@angular/router';
import {NickMermigesComponent} from '../pages/nick-mermiges/nick-mermiges.component';

const pageBase = 'page/';
const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
    },
    {
        path: 'page/contact',
        component: ContactComponent
    },
    {
        path: 'page/nick_mermiges',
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
