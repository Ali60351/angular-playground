import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  template: `
    <div>
      <h1>{{ article.name }}</h1>
      <p>{{ article.size }}</p>
    </div>
  `,
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChildComponent {
  @Input() article!: any;

  ngOnChanges(changes: SimpleChanges): void {
    console.log('NgOnChanges called');

    if (
      changes['article'] &&
      changes['article'].currentValue !== changes['article'].previousValue
    ) {
      console.log('Article changed');
    }
  }
}
