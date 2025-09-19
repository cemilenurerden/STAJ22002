import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GebeTakipPage } from './gebe-takip.page';

describe('GebeTakipPage', () => {
  let component: GebeTakipPage;
  let fixture: ComponentFixture<GebeTakipPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GebeTakipPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
