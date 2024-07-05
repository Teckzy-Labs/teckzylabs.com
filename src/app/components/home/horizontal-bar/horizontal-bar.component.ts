import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-horizontal-bar',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './horizontal-bar.component.html',
  styleUrl: './horizontal-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HorizontalBarComponent { }
