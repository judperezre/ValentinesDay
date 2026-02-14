import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-mermaid-cursor',
  templateUrl: './mermaid-cursor.html',
  styleUrls: ['./mermaid-cursor.css']
})
export class MermaidCursorComponent implements AfterViewInit {

  ngAfterViewInit(): void {
    const cursor = document.createElement('img');
    cursor.src = 'Assets/photos/Original-Cursor.png'; 
    cursor.classList.add('mermaid-cursor');
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
      this.createHeart(e.clientX, e.clientY);
    });
  }

  createHeart(x: number, y: number) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.classList.add('heart');
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 800);
  }
}
