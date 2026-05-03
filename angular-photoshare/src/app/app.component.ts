import { Component } from '@angular/core';
import { ArticleOneComponent } from './articles/article-one/article-one.component'
import { RouterOutlet } from '@angular/router';
import { ArticleTwoComponent } from './articles/article-two/article-two.component';
import { ArticleThreeComponent } from './articles/article-three/article-three.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    ArticleOneComponent,
    ArticleTwoComponent,
    ArticleThreeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'angular-photoshare';
}
