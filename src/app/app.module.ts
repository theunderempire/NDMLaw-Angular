import {HttpClientModule} from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { NavigationComponent } from './navigation/navigation.component';
import { HeroComponent } from './hero/hero.component';
import {PageLinkService} from './page-link.service';
import { HomeComponent } from './pages/home/home.component';
import {AppRoutingModule} from './app-routing/app-routing.module';
import { FooterComponent } from './footer/footer.component';
import { NickMermigesComponent } from './pages/nick-mermiges/nick-mermiges.component';
import { ContactComponent } from './pages/contact/contact.component';
import { DivorceComponent } from './divorce/divorce.component';
import { CustodyComponent } from './custody/custody.component';
import { PersonalInjuryComponent } from './personal-injury/personal-injury.component';
import { CivilLitigationComponent } from './civil-litigation/civil-litigation.component';
import { ResourcesComponent } from './resources/resources.component';
import { PapersComponent } from './papers/papers.component';
import {VideosService} from './videos.service';
import { VideosComponent } from './videos/videos.component';


@NgModule({
    declarations: [
        AppComponent,
        NavigationComponent,
        HeroComponent,
        HomeComponent,
        FooterComponent,
        NickMermigesComponent,
        ContactComponent,
        DivorceComponent,
        CustodyComponent,
        PersonalInjuryComponent,
        CivilLitigationComponent,
        ResourcesComponent,
        PapersComponent,
        VideosComponent
    ],
    imports: [
        AppRoutingModule,
        BrowserModule,
        FormsModule,
        HttpClientModule
    ],
    providers: [
        PageLinkService,
        VideosService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
