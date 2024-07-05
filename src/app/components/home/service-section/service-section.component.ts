import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-service-section',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './service-section.component.html',
  styleUrl: './service-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceSectionComponent { }
