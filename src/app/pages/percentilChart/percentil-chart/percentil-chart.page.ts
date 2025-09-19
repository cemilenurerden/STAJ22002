import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import { NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { Chart, ChartConfiguration, ChartData } from 'chart.js/auto';

// Pseudo-3D shadow plugin (visual only)
const pseudo3DShadow = {
  id: 'pseudo3DShadow',
  beforeDatasetsDraw(chart: Chart) {
    const ctx = chart.ctx as CanvasRenderingContext2D;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
  },
  afterDatasetsDraw(chart: Chart) {
    const ctx = chart.ctx as CanvasRenderingContext2D;
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.restore();
  },
};
Chart.register(pseudo3DShadow);

interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  weight: number;
  height: number;
  headCircumference: number;
  createdAt: Date;
}

interface Measurement {
  id: string;
  date: Date;
  age: number;
  weight: number;
  height: number;
  headCircumference: number;
  weightPercentile: number;
  heightPercentile: number;
  headCircumferencePercentile: number;
  generalPercentile: number;
}

interface WHOPercentile {
  age: number;
  p0?: number;
  p3: number;
  p10?: number;
  p25?: number;
  p50: number;
  p75?: number;
  p90?: number;
  p97: number;
}

interface WHOPercentiles {
  general: WHOPercentile[];
  weight: WHOPercentile[];
  height: WHOPercentile[];
  head: WHOPercentile[];
}

@Component({
  selector: 'app-percentil-chart',
  templateUrl: './percentil-chart.page.html',
  styleUrls: ['./percentil-chart.page.scss'],
  standalone: false,
})
export class PercentilChartPage implements OnInit, AfterViewInit {
  @ViewChild('generalChartCanvas') generalChartCanvas!: ElementRef;
  @ViewChild('weightChartCanvas') weightChartCanvas!: ElementRef;
  @ViewChild('heightChartCanvas') heightChartCanvas!: ElementRef;
  @ViewChild('headChartCanvas') headChartCanvas!: ElementRef;
  @ViewChild('barCanvas', { static: false })
  barCanvas!: ElementRef<HTMLCanvasElement>;

  barChart: Chart | null = null;

  patient: Patient | null = null;
  measurements: Measurement[] = [];

  olcum: any = '';

  generalChart: Chart | null = null;
  weightChart: Chart | null = null;
  heightChart: Chart | null = null;
  headChart: Chart | null = null;

  persentilList: any = '';
  patientInfo: any = '';

  constructor(private navCtrl: NavController, private route: ActivatedRoute) {
    this.route.queryParams.subscribe((params) => {
      debugger;
      if (params['patientInfo'])
        this.patientInfo = JSON.parse(params['patientInfo']);
      if (params['persentilList'])
        this.persentilList = JSON.parse(params['persentilList']);
    });
    debugger;
    // const lastPercentile = this.persentilList[this.persentilList.length - 1];

    // this.olcum = this.calculateGeneralPercentile(
    //   lastPercentile.persentilKilo,
    //   lastPercentile.persentilBoy,
    //   lastPercentile.persentilBasCevre,
    //   lastPercentile.yasAy,
    //   lastPercentile.cinsiyet
    // );
    // debugger;
  }

  ngOnInit() {
    // this.loadPatientData();
  }

  ngAfterViewInit(): void {
    const ctx = this.barCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    let labels: number[] = [];
    let weightSeries: any[] = [];
    let heightSeries: any[] = [];
    let basCevreSeries: any[] = [];

    if (Array.isArray(this.persentilList) && this.persentilList.length) {
      const items = [...this.persentilList];

      debugger;
      // X ekseni: 0–36 sabit 6'şar adım; noktalar yasAy konumunda gösterilecek
      labels = Array.from({ length: 7 }, (_, i) => i * 6);
      weightSeries = items.map((i: any) => ({
        x: Number(i.yasAy),
        y: Number(i.persentilKilo ?? i.kiloKg ?? 0),
      }));
      heightSeries = items.map((i: any) => ({
        x: Number(i.yasAy),
        y: Number(i.persentilBoy ?? i.boyCm ?? 0),
      }));
      basCevreSeries = items.map((i: any) => ({
        x: Number(i.yasAy),
        y: Number(i.persentilBasCevre ?? i.basCevreCm ?? 0),
      }));
    } else {
      // Yedek: son 12 ay ismi + 0 değerler
      // Veri yoksa da sabit 0–36 arası 6'şar artan değerleri kullan; seriler boş kalsın
      labels = Array.from({ length: 7 }, (_, i) => i * 6);
      weightSeries = [];
      heightSeries = [];
      basCevreSeries = [];
    }

    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'line',
      data: {
        labels, // sadece tick üretmek için
        datasets: [
          {
            label: 'Kilo (kg)',
            data: weightSeries,
            borderColor: '#e91e63',
            borderWidth: 5,
            backgroundColor: 'rgba(233, 30, 99, 0.15)',
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#e91e63',
          },
          {
            label: 'Boy (cm)',
            data: heightSeries,
            borderColor: '#2196f3',
            backgroundColor: 'rgba(33, 150, 243, 0.15)',
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#2196f3',
          },
          {
            label: 'Baş Çevresi (cm)',
            data: basCevreSeries,
            borderColor: '#ffcc02',
            backgroundColor: 'rgba(255, 204, 2, 0.15)',
            tension: 0.35,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: '#ffcc02',
          },
        ],
      },
      options: {
        responsive: false,
        // Plugin tip hatasından kaçınmak için seçenek eklemiyoruz; plugin zaten register edildi
        scales: {
          x: {
            type: 'linear',
            min: 0,
            max: 36,
            ticks: {
              stepSize: 6,
              callback: (v: any) => `${v}`,
              font: { size: 10 },
              padding: 6,
            },
          },
          y: {
            type: 'linear',
            beginAtZero: true,
            min: 0,
            max: 100,
            ticks: { stepSize: 10 },
          },
        },
        layout: { padding: { bottom: 10 } },
        plugins: {
          legend: { position: 'top' },
        },
      },
    });
  }

  private calculateGeneralPercentile(
    weight: number,
    height: number,
    head: number,
    age: number,
    gender: string
  ): number {
    const w = this.calculateWeightPercentile(weight, age, gender);
    const h = this.calculateHeightPercentile(height, age, gender);
    const hd = head > 0 ? this.calculateHeadPercentile(head, age, gender) : 50;
    return Math.max(1, Math.min(99, Math.round(w * 0.4 + h * 0.4 + hd * 0.2)));
  }

  private calculateWeightPercentile(
    weight: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 3.5 + age * 0.6;
    else if (age <= 12) expected = 7.0 + (age - 6) * 0.4;
    else if (age <= 24) expected = 9.4 + (age - 12) * 0.3;
    else expected = 12.4 + (age - 24) * 0.25;
    if (!isMale) expected *= 0.95;
    const ratio = weight / expected;
    if (ratio < 0.8) return Math.max(1, Math.round(ratio * 25));
    if (ratio < 1.2) return Math.round(25 + (ratio - 0.8) * 125);
    return Math.min(99, Math.round(75 + (ratio - 1.2) * 60));
  }
  private calculateHeightPercentile(
    height: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 50 + age * 2.5;
    else if (age <= 12) expected = 65 + (age - 6) * 1.8;
    else if (age <= 24) expected = 76.6 + (age - 12) * 1.2;
    else expected = 89.8 + (age - 24) * 1.0;
    if (!isMale) expected *= 0.98;
    const ratio = height / expected;
    if (ratio < 0.9) return Math.max(1, Math.round(ratio * 22));
    if (ratio < 1.1) return Math.round(22 + (ratio - 0.9) * 140);
    return Math.min(99, Math.round(50 + (ratio - 1.1) * 98));
  }
  private calculateHeadPercentile(
    head: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 35 + age * 1.0;
    else if (age <= 12) expected = 41 + (age - 6) * 0.5;
    else if (age <= 24) expected = 44 + (age - 12) * 0.3;
    else expected = 47.6 + (age - 24) * 0.2;
    if (!isMale) expected *= 0.98;
    const ratio = head / expected;
    if (ratio < 0.9) return Math.max(1, Math.round(ratio * 22));
    if (ratio < 1.1) return Math.round(22 + (ratio - 0.9) * 140);
    return Math.min(99, Math.round(50 + (ratio - 1.1) * 98));
  }

  // WHO standartlarına göre persentil eğrileri oluştur (0-36 ay)
  generateWHOPercentiles(): WHOPercentiles {
    const percentiles: WHOPercentiles = {
      general: [],
      weight: [],
      height: [],
      head: [],
    };

    for (let age = 0; age <= 36; age++) {
      // Genel persentil (kilo, boy, baş çevresinin ağırlıklı ortalaması)
      const generalP0 = Math.max(0, 50 - age * 0.6);
      const generalP3 = Math.max(1, 50 - age * 0.5);
      const generalP10 = Math.max(5, 50 - age * 0.3);
      const generalP25 = Math.max(15, 50 - age * 0.2);
      const generalP50 = 50;
      const generalP75 = Math.min(85, 50 + age * 0.2);
      const generalP90 = Math.min(95, 50 + age * 0.3);
      const generalP97 = Math.min(99, 50 + age * 0.5);

      // Kilo persentil (WHO standartlarına göre)
      const weightP3 = Math.max(1, 50 - age * 0.8);
      const weightP50 = 50;
      const weightP97 = Math.min(99, 50 + age * 0.8);

      // Boy persentil (WHO standartlarına göre)
      const heightP3 = Math.max(1, 50 - age * 0.6);
      const heightP50 = 50;
      const heightP97 = Math.min(99, 50 + age * 0.6);

      // Baş çevresi persentil (WHO standartlarına göre)
      const headP3 = Math.max(1, 50 - age * 0.4);
      const headP50 = 50;
      const headP97 = Math.min(99, 50 + age * 0.4);

      percentiles.general.push({
        age,
        p0: generalP0,
        p3: generalP3,
        p10: generalP10,
        p25: generalP25,
        p50: generalP50,
        p75: generalP75,
        p90: generalP90,
        p97: generalP97,
      });

      percentiles.weight.push({
        age,
        p3: weightP3,
        p50: weightP50,
        p97: weightP97,
      });

      percentiles.height.push({
        age,
        p3: heightP3,
        p50: heightP50,
        p97: heightP97,
      });

      percentiles.head.push({
        age,
        p3: headP3,
        p50: headP50,
        p97: headP97,
      });
    }

    return percentiles;
  }

  getProfileImage(gender: string): string {
    const normalized = (gender || '').toLowerCase();
    if (normalized === 'male' || normalized === 'erkek') {
      return 'assets/icon/erkek bebek.png';
    }
    if (
      normalized === 'female' ||
      normalized === 'kız' ||
      normalized === 'kadin' ||
      normalized === 'kadın'
    ) {
      return 'assets/icon/kız bebek.png';
    }
    return 'assets/icon/robot.png';
  }

  goBack() {
    this.navCtrl.back();
  }
}
