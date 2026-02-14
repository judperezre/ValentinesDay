import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-hero-header',
  standalone: true,
  templateUrl: './hero-header.html',
  styleUrl: './hero-header.css'
})
export class HeroHeader implements AfterViewInit {

  @ViewChild('bgVideo') video!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const vid = this.video.nativeElement;

    const playVideo = () => {
      vid.play().catch(err => console.log("Bloqueado:", err));
    };

    // Intento inmediato
    playVideo();

    // Si Brave bloquea, esperar primera interacción
    window.addEventListener('click', playVideo, { once: true });
  }
}