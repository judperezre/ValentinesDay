import { Component, AfterViewInit, ElementRef } from '@angular/core';

@Component({
  selector: 'app-memories-section',
  standalone: true,
  templateUrl: './memory-section.html',
  styleUrls: ['./memory-section.css'],
})
export class Memories implements AfterViewInit {

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const elements = this.el.nativeElement.querySelectorAll('.memory');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.3 });

    elements.forEach((el: Element) => observer.observe(el));
  }
   memories = [
    {
      image:'Assets/photos/Recuerdo-1.jpeg',
      text: 'Una noche de salsa💃🏻'
    },
    {
      image: 'Assets/photos/Recuerdo-2.jpeg',
      text: 'Flores para embellecer el jardin de tu vida'
    },
    {
      image: 'Assets/photos/Recuerdo-3.jpeg',
      text: 'Me encantá demasiado trabajar a tu lado 🧑🏻‍💻'
    },
    {
      image: 'Assets/photos/Recuerdo-4.jpeg',
      text: 'Que lindo es viajar contigo ✈️'
    },
    {
      image: 'Assets/photos/Recuerdo-5.jpeg',
      text: 'Soy feliz viendote sonreir 😊'
    },
    {
      image: 'Assets/photos/Recuerdo-6.jpeg',
      text: 'Amo tu entrega y dedicación'
    },
    {
      image: 'Assets/photos/Recuerdo-7.jpeg',
      text: 'Quiero seguir creando recuerdos contigo'
    },
    {
      image: 'Assets/photos/Recuerdo-8.jpeg',
      text: 'Aquí en Colombia o en Ecuador :P'
    },
    {
      image: 'Assets/photos/Recuerdo-9.jpeg',
      text: 'Lo importante es que estemos juntos'
    },
    {
      image: 'Assets/photos/Recuerdo-10.jpeg',
      text: 'Para poder seguir danole profundidad a nuestro mar de recuerdos'
    },
  ];
}
