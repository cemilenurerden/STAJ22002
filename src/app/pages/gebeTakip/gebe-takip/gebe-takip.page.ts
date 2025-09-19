import { Component, OnInit, ViewChild } from '@angular/core';
import { LoadingController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { Api } from 'src/app/providers/api/api';
import { ServiceList } from 'src/app/providers/serviceManager/serviceList';
import { C_Utils } from 'src/app/providers/utils/utils';

@Component({
  selector: 'app-gebe-takip',
  templateUrl: './gebe-takip.page.html',
  styleUrls: ['./gebe-takip.page.scss'],
  standalone: false,
})
export class GebeTakipPage implements OnInit {
  dataSource: any[] = [];
  secilenHasta: any[] = [];
  hastaList: any[] = [];
  filteredHastaList: any[] = [];
  selectedHastaLabel = '';
  // Birim seçimi
  birimList: any[] = [];
  filteredBirimList: any[] = [];
  selectedBirim: any = null;
  selectedBirimLabel = '';
  // Servis/Poliklinik ayrımı
  segmentVal: 'servis' | 'poliklinik' = 'servis';
  servisList: any[] = [];
  poliklinikList: any[] = [];
  filteredServisList: any[] = [];
  filteredPoliklinikList: any[] = [];
  selectedServisBirim: any = null;
  selectedPoliklinikBirim: any = null;
  selectedServisLabel = '';
  selectedPoliklinikLabel = '';

  constructor(
    private loadingCtrl: LoadingController,
    private translate: TranslateService,
    private api: Api,
    public serviceList: ServiceList,
    public c_utils: C_Utils,
  ) { }

  ngOnInit() {
    this.loadBirimler('S');
  }

  setList(setDataArr: any, isEkle: any) {
    this.dataSource = [];
    const dataArr: any[] = [];
    let index = 0;
    setDataArr.forEach((element: any) => {
      element.select = false;
      element.index = index;
      dataArr.push(element);
      index++;
    });
    this.dataSource = dataArr;
  }

  async getHastaGebelikler(isEkle: any) {
    this.translate.get('SERVISMESAJLAR').subscribe(async (dataValues: any) => {
      const loading = await this.loadingCtrl.create({ message: dataValues.LUTFENBEKLEYIN });
      loading.present();

      const selected = this.getSelectedBirim();
      const params: any = {
        hastaId: this.secilenHasta[0] ? this.secilenHasta[0].hastaId?.toString?.() || this.secilenHasta[0].hastaId : '',
        birimId: selected?.birimId || '',
        birimTipi: selected?.birimTipi || '',
      };

      this.dataSource = [];
      const dt = this.api.get2(this.serviceList.IC_GetHastaGebelikler.path, params);
      dt.subscribe(
        (response: any) => {
          loading.dismiss();
          if ((response.status === 200 || response.status === 201) && response.body?.success) {
            const deg = response.body.data || [];
            if (deg.length > 0) {
              this.setList(deg, isEkle);
            }
          } else {
            this.c_utils.GetToast(JSON.stringify(response.body).substring(0, 150), 'middle', 3000, false);
            console.log('getHastaGebelikler error ------>', response.body);
          }
        },
        (error: any) => {
          loading.dismiss();
          this.c_utils.GetToast(dataValues.SERVISHATASI, 'middle', 3000, false);
          console.log('getHastaGebelikler ERROR------->', error);
        }
      );
    });
  }

  private getSelectedBirim(): { birimId: any; birimTipi: 'S' | 'P' } | null {
    if (this.segmentVal === 'servis' && this.selectedServisBirim) {
      return { birimId: this.selectedServisBirim, birimTipi: 'S' };
    }
    if (this.segmentVal === 'poliklinik' && this.selectedPoliklinikBirim) {
      return { birimId: this.selectedPoliklinikBirim, birimTipi: 'P' };
    }
    return null;
  }

  // Hasta seçim popover'ı için basit arama/seleksiyon
  onHastaSearch(ev: any) {
    const q = (ev?.detail?.value || '').toLowerCase().trim();
    this.filteredHastaList = !q
      ? [...this.hastaList]
      : this.hastaList.filter((h: any) =>
          (h.hastaAdiSoyadi || (h.firstName + ' ' + h.lastName) || '').toString().toLowerCase().includes(q)
        );
  }

  onHastaSelect(h: any, ev: any) {
    this.secilenHasta = [h];
    this.selectedHastaLabel = h.hastaAdiSoyadi || (h.firstName + ' ' + h.lastName) || h.hastaId;
    (ev.target as HTMLElement).closest('ion-popover')?.dismiss();
  }

  // Birim seçimi
  async loadBirimler(birimTipi: 'S' | 'P') {
    const params = birimTipi === 'S' ? { birimTipi: 'S', kullaniciVeBirimBazli: true } : { birimTipi: 'P', kullaniciVeBirimBazli: true };
    const dt = this.api.get2(this.serviceList.IC_LoadBirimlerByBirimTipi.path, params);
    dt.subscribe(
      (response: any) => {
        if ((response.status === 200 || response.status === 201) && response.body?.success) {
          if (birimTipi === 'S') {
            this.servisList = response.body.data || [];
            this.filteredServisList = [...this.servisList];
          } else {
            this.poliklinikList = response.body.data || [];
            this.filteredPoliklinikList = [...this.poliklinikList];
          }
        }
      },
      (error: any) => console.error('Birimler yüklenirken hata:', error)
    );
  }

  onServisSearch(ev: any) {
    const q = (ev?.detail?.value || '').toLowerCase().trim();
    this.filteredServisList = !q
      ? [...this.servisList]
      : this.servisList.filter((s: any) => (s.birimAdi || s.adi || s.ad || s.skrsKlinikKodu || '').toString().toLowerCase().includes(q));
  }

  onPoliklinikSearch(ev: any) {
    const q = (ev?.detail?.value || '').toLowerCase().trim();
    this.filteredPoliklinikList = !q
      ? [...this.poliklinikList]
      : this.poliklinikList.filter((b: any) => (b.birimAdi || b.adi || b.ad || '').toString().toLowerCase().includes(q));
  }

  onServisSelect(b: any, ev: any) {
    // Segment'i servis olarak sabitle ve karşıt seçimi temizle
    this.segmentVal = 'servis';
    this.selectedPoliklinikBirim = null;
    this.selectedPoliklinikLabel = '';
    this.selectedServisBirim = b.birimId || b.id || b.skrsKlinikKodu;
    this.selectedServisLabel = b.birimAdi || b.adi || b.ad || b.skrsKlinikKodu;
    (ev.target as HTMLElement).closest('ion-popover')?.dismiss();
    this.loadHastalarForBirim(b, 'S');
  }

  onPoliklinikSelect(b: any, ev: any) {
    // Segment'i poliklinik olarak sabitle ve karşıt seçimi temizle
    this.segmentVal = 'poliklinik';
    this.selectedServisBirim = null;
    this.selectedServisLabel = '';
    this.selectedPoliklinikBirim = b.birimId || b.id || b.skrsKlinikKodu;
    this.selectedPoliklinikLabel = b.birimAdi || b.adi || b.ad || b.skrsKlinikKodu;
    (ev.target as HTMLElement).closest('ion-popover')?.dismiss();
    this.loadHastalarForBirim(b, 'P');
  }

  onSegmentChange(ev: any) {
    this.segmentVal = ev?.detail?.value || 'servis';
    if (this.segmentVal === 'servis' && this.servisList.length === 0) this.loadBirimler('S');
    if (this.segmentVal === 'poliklinik' && this.poliklinikList.length === 0) this.loadBirimler('P');
    // mevcut seçim varsa ilgili hastaları getir
    if (this.segmentVal === 'servis' && this.selectedServisBirim) {
      this.loadHastalarForBirim(this.selectedServisBirim, 'S');
    }
    if (this.segmentVal === 'poliklinik' && this.selectedPoliklinikBirim) {
      this.loadHastalarForBirim(this.selectedPoliklinikBirim, 'P');
    }
  }

  private async loadHastalarForBirim(birim: any, birimTipi: 'S' | 'P') {
    // Reset current selection and lists
    this.secilenHasta = [];
    this.selectedHastaLabel = '';
    this.hastaList = [];
    this.filteredHastaList = [];

    this.translate.get('SERVISMESAJLAR').subscribe(async (dataValues: any) => {
      const loading = await this.loadingCtrl.create({ message: dataValues.LUTFENBEKLEYIN });
      loading.present();

      const endpoint = this.serviceList.IC_GetPoliklinikGridData.path;
      const birimId = typeof birim === 'object' ? (birim?.birimId || birim?.id || null) : birim;
      let params: any = {};
      if (birimTipi === 'S') {
        params = {
          start: 0, limit: 500, birimId, birimTipi: 'S',
          taburcuDurumu: 2, taburcuBasTar: '', taburcuBitTar: '', cikisOnayDurumu: 2,
          module: 'Servis', yatakServis: false, doktorId: '', personelIds: '', cokluArama: ''
        };
      } else {
        params = {
          start: 0, limit: 5000, birimId, birimTipi: 'P',
          girisTarihi: '25/04/2022', cikisTarihi: '25/05/2022', cikisOnayDurumu: 1,
          module: 'Poliklinik', doktorId: '', personelIds: '', cokluArama: '',
          vizBasDtTime: '25/04/2022', vizBitDtTime: '25/05/2022',
        };
      }
      const dt = this.api.get2(endpoint, params);
      dt.subscribe(
        (response: any) => {
          loading.dismiss();
          if ((response.status === 200 || response.status === 201) && response.body != null) {
            if (response.body.success) {
              this.hastaList = response.body.data || [];
              this.filteredHastaList = [...this.hastaList];
            } else {
              this.c_utils.GetToast('Servis Hatası', 'middle', 3000, false);
              console.log('loadHastalarForBirim ERROR------->', JSON.stringify(response));
            }
          }
        },
        (_error: any) => {
          loading.dismiss();
          this.c_utils.GetToast(dataValues.SERVISHATASI, 'middle', 3000, false);
        }
      );
    });
  }

}
