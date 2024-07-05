import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-our-team',
  standalone: true,
  imports: [
    CommonModule,
  ],
  templateUrl: './our-team.component.html',
  styleUrl: './our-team.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OurTeamComponent { }
