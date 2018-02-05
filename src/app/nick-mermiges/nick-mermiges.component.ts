import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-nick-mermiges',
    templateUrl: './nick-mermiges.component.html',
    styleUrls: ['./nick-mermiges.component.css']
})
export class NickMermigesComponent implements OnInit {
    nickImage: string;
    constructor() {
        this.nickImage = '/assets/images/img_hero.png';
    }

    ngOnInit() {
    }
}
