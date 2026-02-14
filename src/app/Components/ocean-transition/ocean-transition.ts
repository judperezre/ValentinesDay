import { Component } from '@angular/core';

@Component({
  selector: 'app-ocean-transition',
  standalone: true,
  template: `
    <button class="dive-button" (click)="dive()">
      {{ buttonText }}
    </button>
  `,
  styleUrl: './ocean-transition.css'
})
export class OceanTransition {

  currentIndex = -1;
  totalMemories = 10; // 🔥 número de recuerdos
  buttonText = '🌊 Sumérgete';

  dive() {

    this.currentIndex++;

    let nextSection: HTMLElement | null = null;

    if (this.currentIndex < this.totalMemories) {
      nextSection = document.getElementById('memory-' + this.currentIndex);
    } else {
      // 👇 cuando termine las fotos va al footer
      nextSection = document.getElementById('memory-footer');
    }

    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }

    if (this.currentIndex >= 0) {
      this.buttonText = '↓';
    }
  }
}
