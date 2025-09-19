export interface IBebekPersentil {
    id?: string |number;
    hasta_id?: string |number;
    tarih?: string;
    yas_ay?: number;
    cinsiyet?: string;
    kilo_kg?: number;
    boy_cm?: number;
    bas_cevre_cm?: number;
    persentil_kilo?: number;
    persentil_boy?: number;
    persentil_bas_cevre?: number;
    notlar?: string;
    olusturma_tarihi?: string;
    olusturan?: string;
    guncelleme_tarihi?: string;
    guncelleyen?: string;
    silindi_mi?: boolean;
    silme_tarihi?: string;
    silen?: string;
    
  }