import { Component } from '@angular/core';
import { HeroHeader } from './Components/hero-header/hero-header';
import { Memories } from './Components/memory-section/memory-section';
import { MermaidCursorComponent } from "./Components/mermaid-cursor/mermaid-cursor";
import { OceanTransition } from "./Components/ocean-transition/ocean-transition";
import { MusicControl } from "./Components/music-control/music-control";


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroHeader, Memories, MermaidCursorComponent, OceanTransition, MusicControl],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
