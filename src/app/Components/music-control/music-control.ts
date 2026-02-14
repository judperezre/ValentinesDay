import { Component, ViewChild, ElementRef } from '@angular/core';

@Component({
  selector: 'app-music-control',
  standalone: true,
  templateUrl: './music-control.html',
  styleUrls: ['./music-control.css']
})
export class MusicControl {

  @ViewChild('bgMusic') audioRef!: ElementRef<HTMLAudioElement>;

  isPlaying = false;

  toggleMusic() {
    const audio = this.audioRef.nativeElement;

    if (this.isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(err => {
        console.error('Error al reproducir:', err);
      });
    }

    this.isPlaying = !this.isPlaying;
  }
}


