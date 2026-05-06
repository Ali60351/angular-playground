import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChildComponent } from './child.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  template: `<div class="p-4 gap-4 bg-gray-100" (mouseover)="onMouseOver()">
    <app-child [article]="formatArticle(article)"></app-child>
  </div>`,
  standalone: true,
  imports: [CommonModule, ChildComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParentComponent {
  article = {
    styleGroupId: '123',
    colorGroupId: '456',
    name: 'Article 1',
    size: {
      width: '32',
      height: '36',
    },
  };

  constructor() {}

  formatArticle(article: typeof this.article) {
    console.log('formatArticle called');

    return {
      ...article,
      size: `${article.size.width}x${article.size.height}`,
    };
  }

  onMouseOver(): void {
    console.log('Mouse over');
  }
}
