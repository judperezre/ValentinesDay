import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MermaidCursorComponent } from './mermaid-cursor';

describe('MermaidCursor', () => {
  let component: MermaidCursorComponent;
  let fixture: ComponentFixture<MermaidCursorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MermaidCursorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MermaidCursorComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
