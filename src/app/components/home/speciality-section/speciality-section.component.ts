import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-speciality-section',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './speciality-section.component.html',
  styleUrl: './speciality-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpecialitySectionComponent { }
