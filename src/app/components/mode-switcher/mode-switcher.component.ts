import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  afterNextRender,
  type OnInit,
} from '@angular/core';

@Component({
  selector: 'mode-switcher',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mode-switcher.component.html',
  styleUrl: './mode-switcher.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModeSwitcherComponent implements OnInit {
  constructor() {
    afterNextRender(() => {
      const mode = localStorage.getItem('mode');

      this.isDarkMode = mode === 'dark';
      this.setDarkModeClass(); // Apply dark mode class initially
    });
  }
  isDarkMode: boolean | undefined;

  //   $(".dark-light-mode").on("click", function (e) {
  //     e.preventDefault();
  //     if ($(this).hasClass("dark-mode")) {
  //         $(this).removeClass("dark-mode");
  //         $("body").removeClass("dark-mode");
  //         localStorage.setItem("mode", "light");
  //     } else {
  //         $(this).addClass("dark-mode");
  //         $("body").addClass("dark-mode");
  //         localStorage.setItem("mode", "dark");
  //     }
  // });

  ngOnInit() {
    // Retrieve mode from localStorage on component initialization
  }

  toggleDarkMode(event: Event) {
    event.preventDefault();
    this.isDarkMode = !this.isDarkMode;

    if (!localStorage) return;
    if (this.isDarkMode) {
      localStorage.setItem('mode', 'dark');
    } else {
      localStorage.setItem('mode', 'light');
    }

    this.setDarkModeClass(); // Update dark mode class on body
  }

  private setDarkModeClass() {
    if (this.isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}
