import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PercentilChartPage } from './percentil-chart.page';

describe('PercentilChartPage', () => {
  let component: PercentilChartPage;
  let fixture: ComponentFixture<PercentilChartPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PercentilChartPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
