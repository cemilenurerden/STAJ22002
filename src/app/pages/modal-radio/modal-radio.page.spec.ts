import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalRadioPage } from './modal-radio.page';

describe('ModalRadioPage', () => {
  let component: ModalRadioPage;
  let fixture: ComponentFixture<ModalRadioPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ModalRadioPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
