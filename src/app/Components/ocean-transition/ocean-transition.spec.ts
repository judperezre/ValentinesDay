import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OceanTransitionComponent } from './ocean-transition';

describe('OceanTransitionComponent', () => {
  let component: OceanTransitionComponent;
  let fixture: ComponentFixture<OceanTransitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OceanTransitionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OceanTransitionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
