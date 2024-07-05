import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-customer-testionial',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './customer-testionial.component.html',
  styleUrl: './customer-testionial.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CustomerTestionialComponent { }
