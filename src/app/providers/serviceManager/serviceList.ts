import { Injectable } from "@angular/core";
import { IService } from "./serviceModel";

//@Injectable()
export class ServiceList {

  //#region  MobileBaas Servis Listesi
  public IC_CasTicket: IService = { path: "tickets", desc: "Cas TGT alımı ve oturum açma metodu", appTipi: "YURT_ICI" };
  public IC_QrBilgi: IService = { path: "api/qr-bilgi", desc: "Kurum qr bilgi alır", appTipi: "YURT_ICI" };
  public IC_Uygulamas: IService = { path: "api/uygulamas", desc: "Uygulamaları getirir", appTipi: "YURT_ICI" };
  public IC_Yetkigrups: IService = { path: "api/yetki-grups", desc: "Uygulamaları getirir", appTipi: "YURT_ICI" };
  public IC_KullaniciYetkisAll: IService = { path: "api/kullanici-yetkis-yetkis-all", desc: "Kullanıcı yetkilieri getirir", appTipi: "YURT_ICI" };
  public IC_GetOrganizations: IService = { path: "api/getOrganizationsByUsername", desc: "Kullanıcıya adına göre tanımlı kurumları getiren metod", appTipi: "YURT_ICI" };
  public IC_SmsVerification: IService = { path: "api/personel-sms-gonder-usbs", desc: "Sms onayla", appTipi: "YURT_ICI" };
  


  //#region  YURT_ICI Servis Listesi
  public IC_PersonelBilgilerByUsername: IService = { path: "hbys-web/ws/kullanicilar/getSessionUserNameSurname.ajax", desc: "Kullanıcı bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_PersonelBilgi: IService = { path: "hbys-web/ws/personelSicil/getPersonelBilgilerByUsername.ajax", desc: "Kullanıcı bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_LoadBirimPersoneller: IService = { path: "hbys-web/ws/poliklinik/loadBirimPersoneller.ajax", desc: "Birim personelerin listesi", appTipi: "YURT_ICI" };
  public IC_GetLookUpYetkisi: IService = { path: "hbys-web/ws/getLookUpYetkisi.ajax", desc: "Yey", appTipi: "YURT_ICI" };
  public IC_HastaAra: IService = { path: "hbys-web/ws/hastaAra.ajax", desc: "Hasta aarama", appTipi: "YURT_ICI" };
  public IC_LogoutService: IService = { path: "hbys-web/ws/logout.ajax", desc: "Logout Fonksiyonu", appTipi: "YURT_ICI" };


  //#region Poliklinik işlemler
  public IC_GetLoadBirimlerByBirimTipi: IService = { path: "hbys-web/ws/birimler/loadBirimlerByBirimTipi.ajax", desc: "Birim Tipine göre birimleri listeler", appTipi: "YURT_ICI" };
  public IC_GetPoliklinikGridData: IService = { path: "hbys-web/ws/poliklinik/getPoliklinikGridData.ajax", desc: "Poliklinikteki hastaları sorgulama ve listeleme metodu.", appTipi: "YURT_ICI" };
  public IC_GetHastaFotosByHastaId: IService = { path: "hbys-web/ws/ayaktan/getHastaFotosByHastaId.ajax", desc: "Sistemde kayıtlı olan hasta resmini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveHastaFotoForMobile: IService = { path: "hbys-web/ws/ayaktan/saveHastaFotoForMobile.ajax", desc: "Hasta fotoğrafını günceller.", appTipi: "YURT_ICI" };
  public IC_GetLookUpTreeData: IService = { path: "hbys-web/ws/lookup/getLookUpTreeData.ajax", desc: "Gruplu iç içe listeleri döndürür.", appTipi: "YURT_ICI" };
  public IC_GetPatientAlarmsData: IService = { path: "hbys-web/ws/poliklinik/getTaniAnemnezler.ajax", desc: "Hasta alarm listelerini döndürür.", appTipi: "YURT_ICI" };
  public IC_GetKurumYatanHastalar: IService = { path: "hbys-web/ws/servis/getKurumYatanHastalar.ajax", desc: "Hasta listesi getirir.", appTipi: "YURT_ICI" };
  public IC_GetIstekler: IService = { path: "hbys-web/ws/istek/getIstekler.ajax", desc: "İstek listesi getirir.", appTipi: "YURT_ICI" };
  

  public IC_GetTaniAnemnezler: IService = { path: "hbys-web/ws/poliklinik/getTaniAnemnezler.ajax", desc: "Geçmiş Tanı Alerjik,Bulaşıcı Hastalık, kronik Hastalık, Soygeçmiş, Özgeçmiş", appTipi: "YURT_ICI" };
  public IC_GetGelismisAnamnezBilgileri: IService = { path: "hbys-web/ws/poliklinik/getGelismisAnamnezBilgileri.ajax", desc: "Geçmiş Tanı Alerjik,Bulaşıcı Hastalık, kronik Hastalık, Soygeçmiş, Özgeçmiş", appTipi: "YURT_ICI" };
  public IC_GetOperasyonAnemnezler: IService = { path: "hbys-web/ws/poliklinik/getOperasyonAnemnezler.ajax", desc: "Geçmiş Operasyonlar", appTipi: "YURT_ICI" };
  public IC_GetProtezOrtez: IService = { path: "hbys-web/ws/poliklinik/getProtezOrtez.ajax", desc: "Geçmiş  Protez Ortez", appTipi: "YURT_ICI" };
  public IC_GetDuzenliIlaclar: IService = { path: "hbys-web/ws/poliklinik/getDuzenliIlaclar.ajax", desc: "Geçmiş  Duzenli Ilaclar", appTipi: "YURT_ICI" };
  public IC_GetSurekliKullanilanCihaz: IService = { path: "hbys-web/ws/poliklinik/getSurekliKullanilanCihaz.ajax", desc: "Geçmiş  Surekli Kullanilan Cihaz", appTipi: "YURT_ICI" };
  public IC_GetSikayeHikayet: IService = { path: "hbys-web/ws/poliklinik/getSikayeHikayet.ajax", desc: " Sikayet Hikaye", appTipi: "YURT_ICI" };
  public IC_GetEskiAnemnezler: IService = { path: "hbys-web/ws/poliklinik/getEskiAnemnezler.ajax", desc: "Eski Anemnezler", appTipi: "YURT_ICI" };
  public IC_GetKlinikAnemnezler: IService = { path: "hbys-web/ws/acil/getKlinikAnemnezler.ajax", desc: "Klinik Anemnezler", appTipi: "YURT_ICI" };
  public IC_GetHastaAcilTelefonlar: IService = { path: "hbys-web/ws/acil/getHastaAcilTelefonlar.ajax", desc: "Hasta Acil Telefonlar", appTipi: "YURT_ICI" };
  public IC_GetSikKullanilanMetinler: IService = { path: "hbys-web/ws/poliklinik/getSikKullanilanMetinler.ajax", desc: "Sık kullanılan metinleri getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateSikKullanilanMetinler: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateSikKullanilanMetinler.ajax", desc: "Sık kullanılan metinlere yeni metin ekler.", appTipi: "YURT_ICI" };
  public IC_RemoveSikKullanilanMetinler: IService = { path: "hbys-web/ws/poliklinik/removeSikKullanilanMetinler.ajax", desc: "Sık kullanılan metinlerden seçili olanı siler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKlinikAnemnezYakinmaHikaye: IService = { path: "hbys-web/ws/acil/saveOrUpdateKlinikAnemnezYakinmaHikaye.ajax", desc: "Klinik veriler sayfasında tanı,yakınma,hikaye ekleme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKlinikAnemnez: IService = { path: "hbys-web/ws/acil/saveOrUpdateKlinikAnemnez.ajax", desc: "Klinik veriler sayfasında bulgular,klinik izlem,uygulanan tedavi,karar,öneriler ekleme", appTipi: "YURT_ICI" };
  public IC_GetTanilarByVizitHareketId: IService = { path: "hbys-web/ws/ameliyat/getTanilarByVizitHareketId.ajax", desc: "Klinik veriler sayfasında tanı bölümündeki tanı aktarma işlemi.", appTipi: "YURT_ICI" };
  public IC_LoadTanilar: IService = { path: "hbys-web/ws/poliklinik/loadTanilar.ajax", desc: "Gelişmiş Anamnezde tanıları çeker", appTipi: "YURT_ICI" };
  public IC_LoadSelectiveHizmetler: IService = { path: "hbys-web/ws/hizmet/loadSelectiveHizmetler.ajax", desc: "Gelişmiş Anamnezde operasyon ekleme operasyon listi çeker", appTipi: "YURT_ICI" };
  public IC_GetOrtezProtezComboHQL: IService = { path: "hbys-web/ws/poliklinik/getOrtezProtezComboHQL.ajax", desc: "Gelişmiş Anamnezde ortez eklemede  bulunan ortez listi çeker", appTipi: "YURT_ICI" };
  public IC_GetAllMedicines: IService = { path: "hbys-web/ws/poliklinik/getAllMedicines.ajax", desc: "Gelişmiş Anamnezde ilaç eklemede bulunan ilaç listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetAlerjiIdCombo: IService = { path: "hbys-web/ws/poliklinik/getAlerjiIdCombo.ajax", desc: "Gelişmiş Anamnezde alerji eklemede alerji listi çeker", appTipi: "YURT_ICI" };
  public IC_DeleteAnemnezGecmisGrid: IService = { path: "hbys-web/ws/poliklinik/deleteAnemnezGecmisGrid.ajax", desc: "Gelişmiş Anamnezde anamnez silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTaniAnemnezler: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTaniAnemnezler.ajax", desc: "Geçmiş anamnez ekle.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateOperasyonAnemnezler: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateOperasyonAnemnezler.ajax", desc: "Anamnezde operasyon ekle.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateProtezOrtez: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateProtezOrtez.ajax", desc: "Anamnezde protez ortez ekle.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateMedicines: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateMedicines.ajax", desc: "Anamnezde ilaç ekle.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKullanilanCihaz: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKullanilanCihaz.ajax", desc: "Anamnezde cihaz ekle.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAnemnezForm: IService = { path: "hbys-web/ws/agizDis/saveOrUpdateAnemnezForm.ajax", desc: "Anamnezde alışkanlık özel testler update.", appTipi: "YURT_ICI" };
  public IC_GetAnemnezFormBilgileri: IService = { path: "hbys-web/ws/agizDis/getAnemnezFormBilgileri.ajax", desc: "Anamnezde alışkanlık özel testler bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVizitAcilTelefonlar: IService = { path: "hbys-web/ws/acil/saveOrUpdateVizitAcilTelefonlar.ajax", desc: " Telefonları kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetVizitBilgiler: IService = { path: "hbys-web/ws/acil/getVizitBilgiler.ajax", desc: "Vizit bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVizitBilgiler: IService = { path: "hbys-web/ws/acil/saveOrUpdateVizitBilgiler.ajax", desc: "Vizit bilgilerini kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetAyaktanHastaKabulGrid: IService = { path: "hbys-web/ws/ayaktan/getAyaktanHastaKabulGrid.ajax", desc: "Ayaktan hasta kabul bilgilerini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Müdalahe işlemler
  public IC_GetTetkiklerWithHql: IService = { path: "hbys-web/ws/poliklinik/getTetkiklerWithHql.ajax", desc: "Müdahale listesini çeker", appTipi: "YURT_ICI" };
  public IC_LoadBransHizmetler: IService = { path: "hbys-web/ws/poliklinik/loadBransHizmetler.ajax", desc: "Müdahalede hizmet listesini çeker.", appTipi: "YURT_ICI" };
  public IC_LoadAlinanTakiplerVizitHareketBazli: IService = { path: "hbys-web/ws/poliklinik/loadAlinanTakiplerVizitHareketBazli.ajax", desc: "Müdahalede alınan takip listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetFiyatByFiyatGrupId: IService = { path: "hbys-web/ws/poliklinik/getFiyatByFiyatGrupId.ajax", desc: "Müdahalede seçilen hizmetin fiyat bilgisini çeker.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTetkikler: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTetkikler.ajax", desc: "Müdahale modülünde yeni bir müdahale ekleme.", appTipi: "YURT_ICI" };
  public IC_RemoveMultiSelectedTetkik: IService = { path: "hbys-web/ws/poliklinik/removeMultiSelectedTetkik.ajax", desc: "Müdahale listesinden girilmiş müdahale silme", appTipi: "YURT_ICI" };
  public IC_ChangeHastaMalzemeDahilHaric: IService = { path: "hbys-web/ws/fatura/changeHastaMalzemeDahilHaric.ajax", desc: "Müdahale listesinden dahili harici değiştir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateConvertedHastaIslem: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateConvertedHastaIslem.ajax", desc: "Müdahale listesinden seçilen item ı resmi/ücretliye çevirme", appTipi: "YURT_ICI" };
  public IC_SetOzelDurumGeneric: IService = { path: "hbys-web/ws/fatura/setOzelDurumGeneric.ajax", desc: "Müdahale listesinden seçilen item a özel durum ekle", appTipi: "YURT_ICI" };
  //#endregion

  //#region Nöbet Devir işlemler
  public IC_GetInvazivBirimler: IService = { path: "hbys-web/ws/enfeksiyon/getInvazivBirimler.ajax", desc: "Birim listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHemsireler: IService = { path: "hbys-web/ws/enfeksiyon/getHemsireler.ajax", desc: "Hemşire listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHemsireDevirTeslimListesi: IService = { path: "hbys-web/ws/enfeksiyon/getHemsireDevirTeslimListesi.ajax", desc: "Hemşire Devir listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetSaveOrUpdateHemsireDevirTeslim: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHemsireDevirTeslim.ajax", desc: "Nöbet Devir Teslim Formunu kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveNobetDevirTeslim: IService = { path: "hbys-web/ws/enfeksiyon/removeNobetDevirTeslim.ajax", desc: "Nöbet Devir Teslim Formundan kayıt siler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaDevirTeslimOnay: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHastaDevirTeslimOnay.ajax", desc: "Nöbet Devir Teslim onayını kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetHemsireHastaDevirTeslimListesi: IService = { path: "hbys-web/ws/enfeksiyon/getHemsireHastaDevirTeslimListesi.ajax", desc: "Hemşire Hasta Devir Teslim listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetDevredilecekHastalar: IService = { path: "hbys-web/ws/enfeksiyon/getDevredilecekHastalar.ajax", desc: "Devredilecek hasta listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetDevredilenHastalar: IService = { path: "hbys-web/ws/enfeksiyon/getDevredilenHastalar.ajax", desc: "Devredilen hasta listesini çeker.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaDevirTeslim: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHastaDevirTeslim.ajax", desc: "Devir teslim işlemini kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveSaveOrUpdateHastaDevirTeslim: IService = { path: "hbys-web/ws/enfeksiyon/removeHastaDevirTeslim.ajax", desc: "Hastayı siler.", appTipi: "YURT_ICI" };
  public IC_RemoveHemsireHastaDevirTeslim: IService = { path: "hbys-web/ws/enfeksiyon/removeHemsireHastaDevirTeslim.ajax", desc: "Devir teslimi siler.", appTipi: "YURT_ICI" };
  //#endregion

  //#region Persentil
  public IC_GetPersentilForm: IService = { path: "hbys-web/ws/nutrusyonCocuk/getPersentilForm.ajax", desc: "Persentil form listeler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdatePersentilForm: IService = { path: "hbys-web/ws/nutrusyonCocuk/saveOrUpdatePersentilForm.ajax", desc: "Persentil form kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemovePersentilForm: IService = { path: "hbys-web/ws/nutrusyonCocuk/removePersentilForm.ajax", desc: "Persentil form siler.", appTipi: "YURT_ICI" };

  //#endregion 


  //#region Hasta Transfer
  public IC_GetVizitHastaTransferler: IService = { path: "hbys-web/ws/acil/getVizitHastaTransferler.ajax", desc: "Hasta Transfer Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaTransferler: IService = { path: "hbys-web/ws/acil/saveOrUpdateHastaTransferler.ajax", desc: "Hasta transfer işlemini kaydeder.", appTipi: "YURT_ICI" };
  public IC_LoadBirimlerByBirimTipi: IService = { path: "hbys-web/ws/birimler/loadBirimlerByBirimTipi.ajax", desc: "Birim listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetHastaTeslimAl: IService = { path: "hbys-web/ws/servis/getHastaTeslimAl.ajax", desc: "Hasta Transfer Hasta Teslim Al Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaTeslimEt: IService = { path: "hbys-web/ws/servis/getHastaTeslimEt.ajax", desc: "Hasta Transfer Hasta Teslim Et Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaTeslimEt: IService = { path: "hbys-web/ws/servis/saveOrUpdateHastaTeslimEt.ajax", desc: "Hasta Teslim Et kaydeder.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaTeslimAl: IService = { path: "hbys-web/ws/servis/saveOrUpdateHastaTeslimAl.ajax", desc: "Hasta  Teslim Al kaydeder.", appTipi: "YURT_ICI" };

  //public IC_GenericRemoveById: IService = { path: "hbys-web/ws/genericRemoveById.ajax", desc: "Kayıt siler.", appTipi: "YURT_ICI" };



  //public IC_GetPersonellerByKurumId: IService = { path: "hbys-web/rest/personel/getPersonellerByKurumId.ajax", desc: "Personel .", appTipi: "YURT_ICI" };


  //#region Anasayfa Duyurular
  public IC_GetDuyuruAdminPanel: IService = { path: "hbys-web/ws/personelSicil/getDuyuruAdminPanel.ajax", desc: "Duyuru listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetDuyurularDashboardMain: IService = { path: "hbys-web/ws/personelSicil/getDuyurularDashboardMain.ajax", desc: "Duyuru listesini çeker", appTipi: "YURT_ICI" };
  public IC_SetDuyuruOkudum: IService = { path: "hbys-web/ws/personelSicil/setDuyuruOkudum.ajax", desc: "Duyuru okundu olarak set eder.", appTipi: "YURT_ICI" };

  //#endregion



  //#region Glaskow Koma Skalası
  public IC_GetGlaskowSkalasiGridBilgiler: IService = { path: "hbys-web/ws/yogunbakim/getGlaskowSkalasiGridBilgiler.ajax", desc: "Glaskow kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveGlaskow: IService = { path: "hbys-web/ws/yogunbakim/saveGlaskow.ajax", desc: "Glaskow koma skalasını kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveGlaskow: IService = { path: "hbys-web/ws/yogunbakim/removeGlaskow.ajax", desc: "Glaskow koma skalasını siler.", appTipi: "YURT_ICI" };
  //#endregion

  //#region Günlük İşlemler
  public IC_GetGunlukIslemler: IService = { path: "hbys-web/ws/yogunbakim/getGunlukIslemler.ajax", desc: "Günlük işlemler listesini getirir.", appTipi: "YURT_ICI" };
  public IC_RemoveGunlukIslemler: IService = { path: "hbys-web/ws/yogunbakim/removeGunlukIslemler.ajax", desc: "Günlük işlem siler.", appTipi: "YURT_ICI" };
  public IC_SaveGunlukIslemler: IService = { path: "hbys-web/ws/yogunbakim/saveGunlukIslemler.ajax", desc: "Günlük işlem kaydeder.", appTipi: "YURT_ICI" };
  //#endregion

  //#region Periyodik Değişimler
  public IC_GetPeriyodikDegisimlerBaslik: IService = { path: "hbys-web/ws/yogunbakim/getPeriyodikDegisimlerBaslik.ajax", desc: "Periyodik değişimler listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdatePeriyodikDegisimler: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdatePeriyodikDegisimler.ajax", desc: "Periyodik değişimleri kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetPeriyodikDegisimlerDetay: IService = { path: "hbys-web/ws/yogunbakim/getPeriyodikDegisimlerDetay.ajax", desc: "Periyodik değişimlerin detaylarını getirir.", appTipi: "YURT_ICI" };
  public IC_RemovePeriyodikDegisimlerById: IService = { path: "hbys-web/ws/yogunbakim/removePeriyodikDegisimlerById.ajax", desc: "Periyodik değişimlerin detaylarını siler.", appTipi: "YURT_ICI" };
  public IC_CopyPeriyodikDegisimler: IService = { path: "hbys-web/ws/yogunbakim/copyPeriyodikDegisimler.ajax", desc: "Periyodik değişim çoğaltma.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Hasta Notları
  public IC_GetHastaNotlari: IService = { path: "hbys-web/ws/agizDis/getHastaNotlari.ajax", desc: "Hasta notlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaNotlari: IService = { path: "hbys-web/ws/agizDis/saveOrUpdateHastaNotlari.ajax", desc: "Hasta notlarını kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedHastaNot: IService = { path: "hbys-web/ws/agizDis/removeSelectedHastaNot.ajax", desc: "Hasta notlarını siler.", appTipi: "YURT_ICI" };
  //#endregion

  //#region İlaç sarf çıkış işlemler
  public IC_GetHastaMalzemelerGridHQL: IService = { path: "hbys-web/ws/stok/getHastaMalzemelerGridHQL.ajax", desc: "ilaç sarf ekranındaki eklenmiş ilaç sarf listeyi çeker.", appTipi: "YURT_ICI" };
  public IC_GetBirimlerByKullaniciYetki: IService = { path: "hbys-web/ws/stok/getBirimlerByKullaniciYetki.ajax", desc: "ilaç listesinden önce ilaç depolarının listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetMalzemeDepoGridHQL: IService = { path: "hbys-web/ws/stok/getMalzemeDepoGridHQL.ajax", desc: "ilaç listesini çeker", appTipi: "YURT_ICI" };
  public IC_LoadAlinanTakiplerVizitBazli: IService = { path: "hbys-web/ws/poliklinik/loadAlinanTakiplerVizitBazli.ajax", desc: "ilaç listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateConvertedHastaIslemMalzeme: IService = { path: "hbys-web/ws/servis/saveOrUpdateConvertedHastaIslemMalzeme.ajax", desc: "ilaç listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateIlacSarfCikisTarihByHastaIslemId: IService = { path: "hbys-web/ws/stok/saveOrUpdateIlacSarfCikisTarihByHastaIslemId.ajax", desc: "ilaç&sarf çıkış listesinden seçilen elemanın tarihini değiştirir.", appTipi: "YURT_ICI" };
  public IC_RemoveTedaviTakibi: IService = { path: "hbys-web/ws/tedavi/removeTedaviTakibi.ajax", desc: "ilaç siler", appTipi: "YURT_ICI" };
  public IC_GetPaketTanimlarUygula: IService = { path: "hbys-web/ws/eczane/getPaketTanimlarUygula.ajax", desc: "Paket tedavileri listeler", appTipi: "YURT_ICI" };
  public IC_GetPaketTanimDetay: IService = { path: "hbys-web/ws/eczane/getPaketTanimDetay.ajax", desc: "Paket tedavileri listeler", appTipi: "YURT_ICI" };

  //#endregion

  //#region Karar-Taburcu işlemleri
  public IC_GetKararOnerilerByVizHarId: IService = { path: "hbys-web/ws/poliklinik/getKararOnerilerByVizHarId.ajax", desc: "Karar taburcuda karar listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHastaTanilar: IService = { path: "hbys-web/ws/erecete/getHastaTanilar.ajax", desc: "Çıkış Ana Tanısını Çeker", appTipi: "YURT_ICI" };
  public IC_GetCikisLogKayitlari: IService = { path: "hbys-web/ws/poliklinik/getCikisLogKayitlari.ajax", desc: "Karar Taburcuda çıkış kayıt listesini çeker.", appTipi: "YURT_ICI" };
  public IC_UpdateKararOneri: IService = { path: "hbys-web/ws/poliklinik/updateKararOneri.ajax", desc: "Karar Taburcuda listesindeki elemanı update eder.", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedKararOneri: IService = { path: "hbys-web/ws/poliklinik/removeSelectedKararOneri.ajax", desc: "Karar Taburcuda listesindeki elemanı siler", appTipi: "YURT_ICI" };
  public IC_GetKararOneriSikKullanilanlar: IService = { path: "hbys-web/ws/poliklinik/getKararOneriSikKullanilanlar.ajax", desc: "Sık kullanılan karar listesini çeker", appTipi: "YURT_ICI" };
  public IC_UpdateSelectedHazirMetin: IService = { path: "hbys-web/ws/poliklinik/updateSelectedHazirMetin.ajax", desc: "karar sayfasında sık kullanılan listesinde seçilen elemanı update etme işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedKararOneriSikKullanilan: IService = { path: "hbys-web/ws/poliklinik/removeSelectedKararOneriSikKullanilan.ajax", desc: "karar sayfasında sık kullanılan listesinde seçilen elemanı siler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKararOneri: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKararOneri.ajax", desc: "Karar ekranında Sık kullanılanlardan yeni bir karar ekleme işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKararOneriAndAddSikKulanilan: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKararOneriAndAddSikKulanilan.ajax", desc: "Karar ekranında Sık kullanılanlardan yeni bir karar ekleme ve sık kullanılanlara ekleme işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTaburcuFormPoliklinik: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTaburcuFormPoliklinik.ajax", desc: "Taburcu çıkış kaydet işlemi.", appTipi: "YURT_ICI" };
  public IC_GetPoliklinikTaburcu: IService = { path: "hbys-web/ws/poliklinik/getPoliklinikTaburcu.ajax", desc: "Hastanın taburcu olup olmadığını kontrol eder.", appTipi: "YURT_ICI" };
  public IC_GetCikisiKaydedenKullanici: IService = { path: "hbys-web/ws/poliklinik/getCikisiKaydedenKullanici.ajax", desc: "Hastanın taburcu eden kullanıcıyı çeker", appTipi: "YURT_ICI" };
  public IC_IptalCikisDurumuPoliklinik: IService = { path: "hbys-web/ws/poliklinik/iptalCikisDurumuPoliklinik.ajax", desc: "Çıkışı yapılan hastanın çıkışını iptal etme metodu.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAmeliyatRaporBilgileri: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateAmeliyatRaporBilgileri.ajax", desc: "Ameliyat notu kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetAmeliyatRaporBilgileri: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatRaporBilgileri.ajax", desc: "Ameliyat notlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetAmeliyatIslemleriHastaListesi: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatIslemleriHastaListesi.ajax", desc: "Hastaya ait ameliyat işlemlerini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Order işlemler
  public IC_GetTedaviPlanlariYalin: IService = { path: "hbys-web/ws/tedavi/getTedaviPlanlariYalin.ajax", desc: "Order ilaç plan listesi", appTipi: "YURT_ICI" };
  public IC_GetMalzemelerSikkullanilanYalin: IService = { path: "hbys-web/ws/stok/getMalzemelerSikkullanilanYalin.ajax", desc: "Order ilaç listesi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastayaTedaviUygula: IService = { path: "hbys-web/ws/tedavi/saveOrUpdateHastayaTedaviUygula.ajax", desc: "Yeni order ekleme", appTipi: "YURT_ICI" };
  public IC_ResumeSelectedOrder: IService = { path: "hbys-web/ws/servis/resumeSelectedOrder.ajax", desc: "Tedavi planı devam ettirme", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedOrder: IService = { path: "hbys-web/ws/servis/removeSelectedOrder.ajax", desc: "Tedavi planı silme", appTipi: "YURT_ICI" };
  public IC_StopSelectedOrder: IService = { path: "hbys-web/ws/servis/stopSelectedOrder.ajax", desc: "Tedavi planı durduran method", appTipi: "YURT_ICI" };
  public IC_GetGunubirlikIstekDepolar: IService = { path: "hbys-web/ws/eczane/getGunubirlikIstekDepolar.ajax", desc: "Tedavi eklemede günübirlik depoları getirir", appTipi: "YURT_ICI" };
  public IC_GetMedikalIlacDepolar: IService = { path: "hbys-web/ws/eczane/getMedikalIlacDepolar.ajax", desc: "Tedavi eklemede ilaç depolarını getirir", appTipi: "YURT_ICI" };
  public IC_GetMalzemeTipiComboHQL: IService = { path: "hbys-web/ws/stok/getMalzemeTipiComboHQL.ajax", desc: "Tedavi eklemede malzeme tiplerini getirir", appTipi: "YURT_ICI" };
  public IC_GetMukerrerTedaviKontrol: IService = { path: "hbys-web/ws/tedavi/getMukerrerTedaviKontrol.ajax", desc: "Tedavi eklemede mükerrer kayıt olup olmadığını check eder", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateGunubirlikTedaviUygula: IService = { path: "hbys-web/ws/tedavi/saveOrUpdateGunubirlikTedaviUygula.ajax", desc: "Günübirlik tedavi kaydet ", appTipi: "YURT_ICI" };
  public IC_GetOrderSaatleri: IService = { path: "hbys-web/ws/eczane/getOrderSaatleri.ajax", desc: "Uygulama grubuna tanımlı saatler varsa onları getirir.", appTipi: "YURT_ICI" };
  public IC_GetRuhsatliEndikasyon: IService = { path: "hbys-web/ws/eczane/getRuhsatliEndikasyon.ajax", desc: "Uygulama grubuna tanımlı saatler varsa onları getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaYemekOrderListesi: IService = { path: "hbys-web/ws/diyet/getHastaYemekOrderListesi.ajax", desc: "Yemek listesi getirir.", appTipi: "YURT_ICI" };
  public IC_RemoveDiyetPlaniDetay: IService = { path: "hbys-web/ws/diyet/removeDiyetPlaniDetay.ajax", desc: "Diyet kaydı siler.", appTipi: "YURT_ICI" };

  //#endregion

  //#region lookup işlemler
  public IC_GetLookup: IService = { path: "hbys-web/ws/getLookup.ajax", desc: "Lookup", appTipi: "YURT_ICI" };
  public IC_GetLookUpDetayListByLookUpId: IService = { path: "hbys-web/ws/lookupdetay/getLookUpDetayListByLookUpId.ajax", desc: "Lookup", appTipi: "YURT_ICI" };
  //#endregion

  //#region hbys de tanımlı parametreleri almak için
  public IC_GetQuestionAnswerUniqueValue: IService = { path: "hbys-web/ws/parameter/getQuestionAnswerUniqueValue.ajax", desc: "Parmatereleri almak için", appTipi: "YURT_ICI" };
  //#endregion

  //#region global generic silme işlemi işlemler
  public IC_GenericRemoveById: IService = { path: "hbys-web/ws/genericRemoveById.ajax", desc: "Global generic silme", appTipi: "YURT_ICI" };
  //#endregion

  //#region Yaşam bulgulari işlemler
  public IC_GetVizitYasamBulgular: IService = { path: "hbys-web/ws/poliklinik/getVizitYasamBulgular.ajax", desc: "Yaşam bulguları listesi", appTipi: "YURT_ICI" };

  public IC_SaveOrUpdateYasamBulgular: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateYasamBulgular.ajax", desc: "Yaşam bulgusu Kaydet", appTipi: "YURT_ICI" };
  //#endregion

  //#region Tedavi Uygulama (order) işlemler
  public IC_GetHastaBilgileri: IService = { path: "hbys-web/ws/eczane/getHastaBilgiler.ajax", desc: "HastaBilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaBilgileriByVizitId: IService = { path: "hbys-web/ws/poliklinik/getHastaBilgileriByVizitId.ajax", desc: "HastaBilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_GetTedaviUygulama: IService = { path: "hbys-web/ws/tedavi/getTedaviUygulama.ajax", desc: "Uygulacak tedaviler listeler,Doğrulama içinde bu metod kulanılır", appTipi: "YURT_ICI" };
  public IC_GetMalzemeBarkodlarQrCode: IService = { path: "hbys-web/ws/eczane/getMalzemeBarkodlarQrCode.ajax", desc: "Farklı barkod kullanan ilaçlar için", appTipi: "YURT_ICI" };
  public IC_GetTedaviDogrulaJenerikKontrolByBarkod: IService = { path: "hbys-web/ws/eczane/getTedaviDogrulaJenerikKontrolByBarkod.ajax", desc: "Farklı barkod kullanan  jenerik ilaçlar için", appTipi: "YURT_ICI" };
  public IC_GetHizmetMalzemeler: IService = { path: "hbys-web/ws/hizmet/getHizmetMalzemeler.ajax", desc: "Tedavide MalzemeId göre ek hizmetleri kontrol eder.", appTipi: "YURT_ICI" };
  public IC_UpdateUrunDogrulamaGeriAl: IService = { path: "hbys-web/ws/stok/updateUrunDogrulamaGeriAl.ajax", desc: "Dogrulanan urunu geri alır.", appTipi: "YURT_ICI" };
  public IC_SetHmidQrCodeHemsireUrunDogrula: IService = { path: "hbys-web/ws/eczane/setHmidQrCodeHemsireUrunDogrula.ajax", desc: "KareKod işlemleri için uygulanmaktadır.", appTipi: "YURT_ICI" };
  public IC_GetPersonelIlacBransKisitlama: IService = { path: "hbys-web/ws/eczane/getPersonelIlacBransKisitlama.ajax", desc: "MalzemeId göre kullancı kısıtlaması var mı.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTedaviTakiplerDogrulama: IService = { path: "hbys-web/ws/tedavi/saveOrUpdateTedaviTakiplerDogrulama.ajax", desc: "Urun dogrulama kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_GetIstekDetaylarFromKanBankasi: IService = { path: "hbys-web/ws/kanBankasiTR/getIstekDetaylarFromKanBankasi.ajax", desc: "Kan urunu doğrulamak için kullanılır", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTedaviIstekCikis: IService = { path: "hbys-web/ws/tedavi/saveOrUpdateTedaviIstekCikis.ajax", desc: "Ilaç çıkış işlemleri", appTipi: "YURT_ICI" };
  public IC_SetTedaviPlaniDogrulama: IService = { path: "hbys-web/ws/tedavi/setTedaviPlaniDogrulama.ajax", desc: "Kan  çıkış işlemleri", appTipi: "YURT_ICI" };
  public IC_GetMalzemelerSikkullanilanYalinByMalzemeId: IService = { path: "hbys-web/ws/stok/getMalzemelerSikkullanilanYalinByMalzemeId.ajax", desc: "Orde seçilen ilaç bilgilerini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateStokIadeTalepEtme: IService = { path: "hbys-web/ws/stok/saveOrUpdateStokIadeTalepEtme.ajax", desc: "Order seçilen ilaç iade eder.", appTipi: "YURT_ICI" };
  public IC_SetKarisimIlacDogrula: IService = { path: "hbys-web/ws/tedavi/setKarisimIlacDogrulama.ajax", desc: "Karışım Bilgileri Set.", appTipi: "YURT_ICI" };
  public IC_GetPrescriptionClinicControl: IService = { path: "hbys-web/ws/tedavi/getPrescriptionClinicControl.ajax", desc: "İlaç sarf çıkış Vademecum açar.", appTipi: "YURT_ICI" };
  public IC_GetDefAnswerBySirketIdAndValueId: IService = { path: "hbys-web/ws/vademecum/getDefAnswerBySirketIdAndValueId.ajax", desc: "Vademecum açar.", appTipi: "YURT_ICI" };
  // public IC_GetVademecumIlacMaksimumDoz: IService = { path: "hbys-web/ws/tedavi/getVademecumIlacMaksimumDoz.ajax", desc: "Maksimum doz kontrolü.", appTipi: "YURT_ICI" };

  //#endregion

  //#region HomeForm
  public IC_GetKayitZamanlari: IService = { path: "hbys-web/ws/acil/getKayitZamanlari.ajax", desc: "HomeFormdaki genel kısmında kullanılacak acil müdahale ve değerlendirme form listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetAcilMudahaleFormu: IService = { path: "hbys-web/ws/acil/getAcilMudahaleFormu.ajax", desc: "HomeFormda çekilen  acil müdahale ve değerlendirme form listesinin ilk elemanının değerlendirme form bilgilerini çeker.", appTipi: "YURT_ICI" };
  public IC_GetAgriDegerlendirme: IService = { path: "hbys-web/ws/servis/getAgriDegerlendirme.ajax", desc: "Ağrı değerlendirme form listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAcilMudahaleFormu: IService = { path: "hbys-web/ws/acil/saveOrUpdateAcilMudahaleFormu.ajax", desc: "Acil müdahale ve tedavi formu kaydetme işlemi", appTipi: "YURT_ICI" };
  public IC_GetPersonellerByKurumId: IService = { path: "hbys-web/ws/personel/getPersonellerByKurumId.ajax", desc: "Ağrı eklemede hemşire listesini getiren method", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAgriDegerlendirme: IService = { path: "hbys-web/ws/servis/saveOrUpdateAgriDegerlendirme.ajax", desc: "Yeni ağri ekleme methodu", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTriyaj: IService = { path: "hbys-web/ws/acil/saveOrUpdateTriyaj.ajax", desc: "Triyaj bilgisi update işlemi", appTipi: "YURT_ICI" };
  public IC_HastaDoktorDegistir: IService = { path: "hbys-web/ws/poliklinik/hastaDoktorDegistir.ajax", desc: "Seçilen hastada doktor değiştirme işlemi", appTipi: "YURT_ICI" };
  public IC_AsistanDoktorSec: IService = { path: "hbys-web/ws/poliklinik/asistanDoktorSec.ajax", desc: "Seçilen hastada asistan doktor değiştirme işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveAgriDegerlendirme: IService = { path: "hbys-web/ws/servis/removeAgriDegerlendirme.ajax", desc: "Seçilen ağrı değerlendirme kaydını silme işlemi.", appTipi: "YURT_ICI" };
  public IC_ShowLanguageRecords: IService = { path: "hbys-web/ws/uyarilar/showLanguageRecords.ajax", desc: "Uyarı Mesajlarını getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Ikbs
  public IC_GetPersonelSorgulamaListesi: IService = { path: "ikbs-web/ws/personelSicil/getPersonelSorgulamaListesi.ajax", desc: "Personel sorgu listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetPersonelIzinBilgileri: IService = { path: "ikbs-web/ws/personelSicil/getPersonelIzinBilgileri.ajax", desc: "Personel izin bilgilerini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region TaniEkle
  public IC_GetVizitHareketTanilariByVizHarIdHql: IService = { path: "hbys-web/ws/poliklinik/getVizitHareketTanilariByVizHarIdHql.ajax", desc: "Önceden eklenen tanı listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetVizitHareketTanilariByVizHarId: IService = { path: "hbys-web/ws/poliklinik/getVizitHareketTanilariByVizHarId.ajax", desc: "Önceden eklenen tanı listesini çeker", appTipi: "YURT_ICI" };
  public IC_UpdateSelectedHastaTaniAnatani: IService = { path: "hbys-web/ws/poliklinik/updateSelectedHastaTaniAnatani.ajax", desc: "Tanı listesinden seçilen tanının ana tanı olarak seçer/kaldırır.", appTipi: "YURT_ICI" };
  public IC_GetBildirimYapilmisFormlarByTani: IService = { path: "hbys-web/ws/poliklinik/getBildirimYapilmisFormlarByTani.ajax", desc: "Silinecek tanının bildirim yapılmış formu olup olmadığını check eder.", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedTani: IService = { path: "hbys-web/ws/poliklinik/removeSelectedTani.ajax", desc: "Listeden tanı silme işlemi", appTipi: "YURT_ICI" };
  public IC_UpdateSelectedPrimerTani: IService = { path: "hbys-web/ws/poliklinik/updateSelectedPrimerTani.ajax", desc: "Primer tanı ekle/kaldır", appTipi: "YURT_ICI" };
  public IC_GetSelectableTanilar: IService = { path: "hbys-web/ws/tanilar/getSelectableTanilar.ajax", desc: "Tanı eklemede tanı listesinin çeker", appTipi: "YURT_ICI" };
  public IC_GetTaniByKodu: IService = { path: "hbys-web/ws/poliklinik/getTaniByKodu.ajax", desc: "Tanı eklemede seçilen yeni tanının kodunu sorgulama işlemi", appTipi: "YURT_ICI" };
  public IC_GetTanilarByHastaId: IService = { path: "hbys-web/ws/poliklinik/getTanilarByHastaId.ajax", desc: "Hastanın geçmiş tanılarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveTani: IService = { path: "hbys-web/ws/poliklinik/saveTani.ajax", desc: "Yeni tanı ekleme işlemi", appTipi: "YURT_ICI" };
  public IC_GetSikKullanilanTanilar: IService = { path: "hbys-web/ws/poliklinik/getSikKullanilanTanilar.ajax", desc: "Sık kullanılan tanı listesini çeker.", appTipi: "YURT_ICI" };
  public IC_IsSonKirilimTanisi: IService = { path: "hbys-web/ws/poliklinik/isSonKirilimTanisi.ajax", desc: "Sık kullanılan tanı listesinden eleman seçtikten sonra son kırılım durumu check ediliyor.", appTipi: "YURT_ICI" };
  public IC_SaveMuayeneGecBaslamaNedeni: IService = { path: "hbys-web/ws/poliklinik/saveMuayeneGecBaslamaNedeni.ajax", desc: "Tanı eklerken geç ekleme nedeni kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_LoadMeslekler: IService = { path: "hbys-web/ws/ayaktan/loadMeslekler.ajax", desc: "Mesleki Maruziyet de meslek listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetKayitAdresBilgileri: IService = { path: "hbys-web/ws/meslekiMaruziyet/getKayitAdresBilgileri.ajax", desc: "Mesleki Maruziyet de adres bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateMeslekiMaruziyet: IService = { path: "hbys-web/ws/meslekiMaruziyet/saveOrUpdateMeslekiMaruziyet.ajax", desc: "Mesleki Maruziyet kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_GetBildirimiZorunluHastalikStatic: IService = { path: "hbys-web/ws/poliklinik/getBildirimiZorunluHastalikStatic.ajax", desc: "Bildirim zorunlu bulaşıcı hastalıklar ekranında genel bilgileri getirir.", appTipi: "YURT_ICI" };
  public IC_GetBildirimiZorunluHastalik: IService = { path: "hbys-web/ws/poliklinik/getBildirimiZorunluHastalik.ajax", desc: "Bildirim zorunlu hastalıklar ekranında önceden kayıt edilen listeyi getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateBildirimiZorunluHastalik: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateBildirimiZorunluHastalik.ajax", desc: "Zorunlu bildirim kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_RemoveBildirimiZorunluHastalik: IService = { path: "hbys-web/ws/poliklinik/removeBildirimiZorunluHastalik.ajax", desc: "Bildirimi zorunlu bulaşıcı hastalıklar bildirim listesindeki elemanı silme işlemi.", appTipi: "YURT_ICI" };
  //#endregion

  //#region Laboratuar işlemleri
  public IC_GetSonucYazdirHastalar: IService = { path: "hbys-web/ws/lbs/sonucOnay/getSonucYazdirHastalar.ajax", desc: "Laboratuar sonuçları getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaSonucTestler: IService = { path: "hbys-web/ws/lbs/sonucOnay/getHastaSonucTestler.ajax", desc: "Laboratuar sonuçlar listesinde seçilen item ın sonuçlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetEhkGridData: IService = { path: "hbys-web/ws/ehk/getEhkGridData.ajax", desc: "Radyoloji ve Pataloji sonuçları getirir.", appTipi: "YURT_ICI" };
  public IC_GetEhkTibbiRapor: IService = { path: "hbys-web/ws/poliklinik/getEhkTibbiRapor.ajax", desc: "Radyoloji ve Pataloji sonuçları getirir.", appTipi: "YURT_ICI" };

  public IC_WriteReportToDb: IService = { path: "hbys-web/ws/jas/writeReportToDb.ajax", desc: "pdf oluşturan method", appTipi: "YURT_ICI" };
  public IC_LoadLabIstekTetkik: IService = { path: "hbys-web/ws/poliklinik/loadLabIstekTetkik.ajax", desc: "Lab. İstek ekranındaki hizmet listesini çeker.", appTipi: "YURT_ICI" };
  public IC_GetRutinHizmetler: IService = { path: "hbys-web/ws/rutin/getRutinHizmetler.ajax", desc: "Lab. istek de Rutin listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetLabIstekler: IService = { path: "hbys-web/ws/istek/getLabIstekler.ajax", desc: "Lab. istek de yapılmış istek listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetWadoOrWorkstationUrlByIstekDetay: IService = { path: "hbys-web/ws/poliklinik/getWadoOrWorkstationUrlByIstekDetay.ajax", desc: "Radyoloji Görüntüsü", appTipi: "YURT_ICI" };
  public IC_GetIstekDetayRapor: IService = { path: "hbys-web/ws/tibbiRapor/getIstekDetayRapor.ajax", desc: "istekDetayId ye göre rapor sonucu getirir", appTipi: "YURT_ICI" };
  public IC_GetPatolojiSonuclar: IService = { path: "hbys-web/ws/patoloji/getPatolojiSonuclar.ajax", desc: "patolojiHareketId ye göre patoloji rapor sonucu getirir", appTipi: "YURT_ICI" };


  public IC_CheckHaftalikCalismaKontrolu: IService = { path: "hbys-web/ws/istek/checkHaftalikCalismaKontrolu.ajax", desc: "Poliklinik haftalık çalışma kontrol", appTipi: "YURT_ICI" };
  public IC_CheckOneriIstek: IService = { path: "hbys-web/ws/istek/checkOneriIstek.ajax", desc: "İstek onerisi döner", appTipi: "YURT_ICI" };
  public IC_GetOneriLabIstekler: IService = { path: "hbys-web/ws/istek/getOneriLabIstekler.ajax", desc: "İstek onerisi döner", appTipi: "YURT_ICI" };
  public IC_GetUyariNotu: IService = { path: "hbys-web/ws/hizmet/getUyariNotu.ajax", desc: "İstek listeye eklenirken uyarı notu olup olmadığı kontrol edilir.", appTipi: "YURT_ICI" };
  public IC_GetHizmetKurumParametreler: IService = { path: "hbys-web/ws/hizmet/getHizmetKurumParametreler.ajax", desc: "İstek listeye eklenirken hizmet kurum paramlarını çeker.", appTipi: "YURT_ICI" };
  public IC_GetCaprazTanim: IService = { path: "hbys-web/ws/lbs/getCaprazTanim.ajax", desc: "İstek listeye eklenirken çapraz tanım kontrol edilir.", appTipi: "YURT_ICI" };
  public IC_CheckOncekiIstekler: IService = { path: "hbys-web/ws/istek/checkOncekiIstekler.ajax", desc: "İstek listeye eklenirken önceki istekler kontrol edilir.", appTipi: "YURT_ICI" };
  public IC_GetBirlikteIslenenTumHizmetler: IService = { path: "hbys-web/ws/poliklinik/getBirlikteIslenenTumHizmetler.ajax", desc: "İstek listeye eklenirken birlikte istenilen istekleri ekleniyor.", appTipi: "YURT_ICI" };
  public IC_GetIstekHizmetler: IService = { path: "hbys-web/ws/hizmet/getIstekHizmetler.ajax", desc: "İstek listeye eklenirken istek hizmetleri.", appTipi: "YURT_ICI" };
  public IC_GetTetkikKisitlarByHizmetId: IService = { path: "hbys-web/ws/istek/getTetkikKisitlarByHizmetId.ajax", desc: "İstek listeye eklenirken hizmet kısıtlaması olup olmadığını kontrol eder.", appTipi: "YURT_ICI" };
  public IC_LoadBirimlerByTipHizmet: IService = { path: "hbys-web/ws/birimler/loadBirimlerByTipHizmet.ajax", desc: "Birimler Hizmet Tipi", appTipi: "YURT_ICI" };
  public IC_GetDahaOncekiIstekler: IService = { path: "hbys-web/ws/istek/getDahaOncekiIstekler.ajax", desc: "İstek listeye eklenirken daha önce istek olup olmadığını kontrol eder.", appTipi: "YURT_ICI" };




  public IC_CheckSutKuralIhlalleriLab: IService = { path: "hbys-web/ws/istek/checkSutKuralIhlalleriLab.ajax", desc: "SUT kural ihlallerini check eder.", appTipi: "YURT_ICI" };
  public IC_CheckIstekler: IService = { path: "hbys-web/ws/istek/checkIstekler.ajax", desc: "İstekleri check eder.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateLabIstekler: IService = { path: "hbys-web/ws/istek/saveOrUpdateLabIstekler.ajax", desc: "Lab isteği kayıt işlemi", appTipi: "YURT_ICI" };

  public IC_GetStoktakiKanUrunleri: IService = { path: "hbys-web/ws/kanBankasiTR/getStoktakiKanUrunleri.ajax", desc: "Stoktaki kan ürünlerini getirir", appTipi: "YURT_ICI" };
  public IC_LoadComboBirimlerByTipi: IService = { path: "hbys-web/ws/servis/loadComboBirimlerByTipi.ajax", desc: "Kan merkezi listesini çeker.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKanIstekFormu: IService = { path: "hbys-web/ws/kanBankasiTR/saveOrUpdateKanIstekFormu.ajax", desc: "Kan istek kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_RemoveIstekler: IService = { path: "hbys-web/ws/istek/removeIstekler.ajax", desc: "Lab istek silme işlemi.", appTipi: "YURT_ICI" };
  public IC_LoadHizmetler: IService = { path: "hbys-web/ws/hizmet/loadHizmetler.ajax", desc: "İstek ekle de hizmet türünü kontrol eder.", appTipi: "YURT_ICI" };
  public IC_GetKulturSonucDetaylar: IService = { path: "hbys-web/ws/lbs/kulturSonuc/getKulturSonucDetaylar.ajax", desc: "Laboratuvar kültür sonuç detay", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateYazdirildi: IService = { path: "lis-web/ws/lbs/sonucOnay/saveOrUpdateYazdirildi.ajax", desc: "Laboratuvar sonuç yazdırma işlemi", appTipi: "YURT_ICI" };
  public IC_GenerateNLabSonucRaporu: IService = { path: "lis-web/ws/lbs/reports/generateNLabSonucRaporu.ajax", desc: "Lab rapor oluşturur", appTipi: "YURT_ICI" };

  public IC_GetLaboratuvarBildirim: IService = { path: "hbys-web/ws/lbs/sonucOnay/getBildirimler.ajax", desc: "laboratuvar bildirim bilgilerini getirir", appTipi: "YURT_ICI" };
  public IC_GetPanikDegerBilgisi: IService = { path: "hbys-web/ws/poliklinik/getPanikDegerBilgisi.ajax", desc: "Hasta Panik değer bilgisi var mı?", appTipi: "YURT_ICI" };
  public IC_GetPatolojiTanim: IService = { path: "hbys-web/ws/patoloji/getPatolojiTanim.ajax", desc: "pataloji tanımturu ne göre", appTipi: "YURT_ICI" };



  //#endregion

  //#region Personel İzin işlemleri
  public IC_GetIzinRaporBilgileri: IService = { path: "hbys-web/ws/personelSicil/getIzinRaporBilgileri.ajax", desc: "Personel rapor izin bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdatePersonelIzinBilgileri: IService = { path: "hbys-web/ws/personelSicil/saveOrUpdatePersonelIzinBilgileri.ajax", desc: "Personel izin kaydeder.", appTipi: "YURT_ICI" };
  // public IC_GetPersonelIzinBilgileri: IService = { path: "hbys-web/ws/personelSicil/getPersonelIzinBilgileri.ajax", desc: "Personel izin bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_GetIzinRaporPersonelListesi: IService = { path: "hbys-web/ws/personelSicil/getIzinRaporPersonelListesi.ajax", desc: "Personel izin bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_RemovePersonelIzinBilgisi: IService = { path: "hbys-web/ws/personelSicil/removePersonelIzinBilgisi.ajax", desc: "Personel izin siler.", appTipi: "YURT_ICI" };
  public IC_GetPersonelYillaraGoreIzin: IService = { path: "hbys-web/ws/personelSicil/getPersonelYillaraGoreIzin.ajax", desc: "Personel yıllara göre izin bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdatePersonelImage: IService = { path: "ikbs-web/ws/personelSicil/saveOrUpdatePersonelImage.ajax", desc: "Personel fotoğraf kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetPersonelImage: IService = { path: "ikbs-web/ws/personelSicil/getPersonelImageBase64.ajax", desc: "Personel fotoğraf getirir.", appTipi: "YURT_ICI" };
  public IC_GetYatisSureleriByVizitId: IService = { path: "hbys-web/ws/servis/getYatisSureleriByVizitId.ajax", desc: "Hasta yatış bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_GetPersonelIzinBilgileriIzinTuruneGore : IService = { path: "ikbs-web/ws/personelSicil/getPersonelIzinBilgileriIzinTuruneGore.ajax", desc: "Izinlere göre getirir.", appTipi: "YURT_ICI" };
  public IC_GetPdksMesaiGetir: IService = { path: "ikbs-web/ws/Pdks/getPdksMesaiGetir.ajax", desc: "Personel Devam Takip mesai verilerini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //NumuneTaşıma ekranı//#region
  public IC_GetBirimlerByBirimTipiLbs: IService = { path: "hbys-web/ws/lbs/getBirimlerByBirimTipi.ajax", desc: "Numune taşıma ekranı birimler", appTipi: "YURT_ICI" };
  public IC_GetPersonelByTcKimlikNo: IService = { path: "hbys-web/ws/lbs/numunePnomatik/getPersonelByTcKimlikNo.ajax", desc: "Numune Kimlik sorgulama", appTipi: "YURT_ICI" };
  public IC_GetTasimaCantalar: IService = { path: "hbys-web/ws/lbs/tasima/getTasimaCantalar.ajax", desc: "Canta Bilgi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTasimaDetay: IService = { path: "hbys-web/ws/lbs/tasima/saveOrUpdateTasimaDetay.ajax", desc: "Taşıma Başlatmada numune okutma", appTipi: "YURT_ICI" };
  public IC_GetTasimaDetay: IService = { path: "hbys-web/ws/lbs/tasima/getTasimaDetay.ajax", desc: "Okutulan numuneden sonra taşıma detay", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTasimaNumuneler: IService = { path: "hbys-web/ws/lbs/tasima/saveOrUpdateTasimaNumuneler.ajax", desc: "Taşıma bittikten sonra numune okutma", appTipi: "YURT_ICI" };



  //#region hemsire İşlemler
  //Hemsire Bakım
  public IC_GetHemsireTanimlari: IService = { path: "hbys-web/ws/acil/getHemsireTanimlari.ajax", desc: "Kayıtlı hemşire Tanımlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetHemsireBakimlar: IService = { path: "hbys-web/ws/acil/getHemsireBakimlar.ajax", desc: "Kayıtlı hemşire Bakımlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetHemsireBakimDetaylar: IService = { path: "hbys-web/ws/acil/getHemsireBakimDetaylar.ajax", desc: "Kayıtlı hemşire Bakım detaylar", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHemsireBakimlar: IService = { path: "hbys-web/ws/acil/saveOrUpdateHemsireBakimlar.ajax", desc: "Hemşire bakım kayıt", appTipi: "YURT_ICI" };
  public IC_RemoveHemsireBakimlar: IService = { path: "hbys-web/ws/acil/removeHemsireBakimlar.ajax", desc: "Hemşire bakım kayıt Sil", appTipi: "YURT_ICI" };

  //Braden
  public IC_GetBradenBasiSkalasi: IService = { path: "hbys-web/ws/yogunbakim/getBradenBasiSkalasi.ajax", desc: "Braden Bası skala list", appTipi: "YURT_ICI" };
  public IC_GetBradenBasiDetaylar: IService = { path: "hbys-web/ws/yogunbakim/getBradenBasiDetaylar.ajax", desc: "Braden Bası yarası listesini getirir.", appTipi: "YURT_ICI" };
  public IC_RemoveBradenBasiSkalasi: IService = { path: "hbys-web/ws/yogunbakim/removeBradenBasiSkalasi.ajax", desc: "Braden Bası yarası silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateBradenBasiSkalasi: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateBradenBasiSkalasi.ajax", desc: "Braden Bası yarası kaydet.", appTipi: "YURT_ICI" };

  // Bası yarası
  public IC_GetYogunBakimBasiYarasi: IService = { path: "hbys-web/ws/acil/getYogunBakimBasiYarasi.ajax", desc: "Bası yarası listesi.", appTipi: "YURT_ICI" };
  public IC_GetCihazTipiComboHQL: IService = { path: "hbys-web/ws/cihaz/getCihazTipiComboHQL.ajax", desc: "Cihaz Listesi getirir.", appTipi: "YURT_ICI" };
  public IC_GetRiskDegerlendirmeSkoru: IService = { path: "hbys-web/ws/olayBildirim/getRiskDegerlendirmeSkoru.ajax", desc: "Risk degerlendirme skorları getirir", appTipi: "YURT_ICI" };
  public IC_GetBasiYarasiDetaylar: IService = { path: "hbys-web/ws/acil/getBasiYarasiDetaylar.ajax", desc: "Bası yaraları detayı getirir", appTipi: "YURT_ICI" };
  public IC_RemoveYogunBakim: IService = { path: "hbys-web/ws/acil/removeYogunBakim.ajax", desc: "Bası yaralarsını silme işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateYogunBakim: IService = { path: "hbys-web/ws/acil/saveOrUpdateYogunBakim.ajax", desc: "Bası yarası kayıt", appTipi: "YURT_ICI" };
  public IC_GetBasiYarasiFoto: IService = { path: "hbys-web/ws/acil/getBasiYarasiFoto.ajax", desc: "Bası yarası fotoğraf listesi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateBasiYarasiFoto: IService = { path: "hbys-web/ws/acil/saveOrUpdateBasiYarasiFoto.ajax", desc: "Bası yarası fotoğraf Kayıt", appTipi: "YURT_ICI" };
  public IC_RemoveBasiYarasiFoto: IService = { path: "hbys-web/ws/acil/RemoveBasiYarasiFoto.ajax", desc: "Bası yarası fotoğraf sil", appTipi: "YURT_ICI" };

  //Sıvı dengesi
  public IC_GetSiviDengeleri: IService = { path: "hbys-web/ws/acil/getSiviDengeleri.ajax", desc: "Sıvı dengeleri liste getir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateSiviDengesi: IService = { path: "hbys-web/ws/acil/saveOrUpdateSiviDengesi.ajax", desc: "Sıvı dengesi Oluşturma,kaydet,güncelle", appTipi: "YURT_ICI" };
  public IC_GetSiviDengeDetaylar: IService = { path: "hbys-web/ws/acil/getSiviDengeDetaylar.ajax", desc: "Sıvı dengesi Alınan ve verilen sıvı detayları list", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateSiviDengeDetaylar: IService = { path: "hbys-web/ws/acil/saveOrUpdateSiviDengeDetaylar.ajax", desc: "Sıvı dengesi Alınan ve verilen sıvı detayları list", appTipi: "YURT_ICI" };


  //İtaki dusme
  public IC_GetVizitItakiDusmeFormlar: IService = { path: "hbys-web/ws/acil/getVizitItakiDusmeFormlar.ajax", desc: "Itaki dusme form list", appTipi: "YURT_ICI" };
  public IC_GetBirimlerCombo: IService = { path: "hbys-web/ws/yatis/getBirimlerCombo.ajax", desc: "Birimleri getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVizitItakiDusmeFormlar: IService = { path: "hbys-web/ws/acil/saveOrUpdateVizitItakiDusmeFormlar.ajax", desc: "İtaki kayıt", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDusmeRiskiOlanHastaItaki: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateDusmeRiskiOlanHastaItaki.ajax", desc: "İtaki Risk kayıt", appTipi: "YURT_ICI" };
  public IC_RemoveVizitItakiDusmeFormlar: IService = { path: "hbys-web/ws/acil/removeVizitItakiDusmeFormlar.ajax", desc: "İtaki kayıt Sil", appTipi: "YURT_ICI" };



  //Glukometre SonuC
  public IC_GetGlukometreSonucGiris: IService = { path: "hbys-web/ws/servis/getGlukometreSonucGiris.ajax", desc: " Glukometre list", appTipi: "YURT_ICI" };
  public IC_RemoveGlukometreSonucGiris: IService = { path: "hbys-web/ws/servis/removeGlukometreSonucGiris.ajax", desc: "Glukometre silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateGlukometreSonucGiris: IService = { path: "hbys-web/ws/servis/saveOrUpdateGlukometreSonucGiris.ajax", desc: "Glukometre Kaydetmek için", appTipi: "YURT_ICI" };


  //#endregion

  //#region Konsultasyon işlemler
  public IC_GetKonsultasyonlar: IService = { path: "hbys-web/ws/poliklinik/getKonsultasyonlar.ajax", desc: "Konsultasyon listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetDisKonsultasyonlar: IService = { path: "hbys-web/ws/poliklinik/getDisKonsultasyonlar.ajax", desc: "Konsultasyon dış istek listesi çekme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKonsultasyonOkunmaBilgisi: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKonsultasyonOkunmaBilgisi.ajax", desc: "Konsultasyon okunup/okunmadı olarak işaretleme", appTipi: "YURT_ICI" };
  public IC_RemoveSelectedKonsultasyon: IService = { path: "hbys-web/ws/poliklinik/removeSelectedKonsultasyon.ajax", desc: "Konsultasyon silme işlemi", appTipi: "YURT_ICI" };
  public IC_GetKonsultasyonlarCevap: IService = { path: "hbys-web/ws/poliklinik/getKonsultasyonlarCevap.ajax", desc: "Konsultasyon cevap listesini çeker.", appTipi: "YURT_ICI" };

  public IC_GetAllBranslar: IService = { path: "hbys-web/ws/brans/getAllBranslar.ajax", desc: "Konsultasyon istenen branş listesi çeker", appTipi: "YURT_ICI" };
  public IC_GetComboBirimlerByTipiFromBransId: IService = { path: "hbys-web/ws/servis/getComboBirimlerByTipiFromBransId.ajax", desc: "Konsultasyonda seçilen branşın birim listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetKonsultasyonDoktorlarForTanim: IService = { path: "hbys-web/ws/poliklinik/getKonsultasyonDoktorlarForTanim.ajax", desc: "Konsultasyonda seçilen birime göre personel listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKonsultasyonlar: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKonsultasyonlar.ajax", desc: "Konsultasyon kaydetme işlemi", appTipi: "YURT_ICI" };
  public IC_GetTumGenKurumlar: IService = { path: "hbys-web/ws/yonetimselIsler/getTumGenKurumlar.ajax", desc: "Konsultasyon dış istek tüm kurum listesi çekme", appTipi: "YURT_ICI" };
  //Labrotuvarda var public IC_LoadComboBirimlerByTipi: IService = { path: "hbys-web/ws/servis/loadComboBirimlerByTipi.ajax", desc: "Kan merkezi listesini çeker.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDisKonsultasyonlar: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateDisKonsultasyonlar.ajax", desc: "Konsultasyon dış istek kaydetme işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKonsultasyonCevap: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateKonsultasyonCevap.ajax", desc: "Konsultasyon cevap kayıt işlemi.", appTipi: "YURT_ICI" };

  public IC_RemoveSelectedDisKonsultasyon: IService = { path: "hbys-web/ws/poliklinik/removeSelectedDisKonsultasyon.ajax", desc: "Konsultasyon dış istek de konsultasyon silme işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveKonsultasyonCevap: IService = { path: "hbys-web/ws/poliklinik/removeKonsultasyonCevap.ajax", desc: "Konsultasyon cevap silme işlemi", appTipi: "YURT_ICI" };
  public IC_GetQuestionAnswerUnique: IService = { path: "hbys-web/ws/parameter/getQuestionAnswerUnique.ajax", desc: "Parametkik İstek", appTipi: "YURT_ICI" };

  //#endregion

  //#region Norton Skalası
  public IC_GetNortonSkalasiGridBilgiler: IService = { path: "hbys-web/ws/yogunbakim/getNortonSkalasiGridBilgiler.ajax", desc: "Norton form list", appTipi: "YURT_ICI" };
  public IC_SaveNorton: IService = { path: "hbys-web/ws/yogunbakim/saveNorton.ajax", desc: "Norton kayıt", appTipi: "YURT_ICI" };
  public IC_RemoveNorton: IService = { path: "hbys-web/ws/yogunbakim/removeNorton.ajax", desc: "Norton kayıt Sil", appTipi: "YURT_ICI" };
  //#endregion
  //#region Elektronik Hasta Kartı
  public IC_GetEhkVizitler: IService = { path: "hbys-web/ws/poliklinik/getEhkVizitler.ajax", desc: "Elektronik Hasta Kartı vizit bilgileri listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetEhkVisitTakip: IService = { path: "hbys-web/ws/poliklinik/getEhkVisitTakip.ajax", desc: "Elektronik Hasta Kartı vizit detay listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetEhkMalzemeTakip: IService = { path: "hbys-web/ws/poliklinik/getEhkMalzemeTakip.ajax", desc: "Elektronik Hasta Kartı malzeme bilgileri listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetEhkTaniTakip: IService = { path: "hbys-web/ws/poliklinik/getEhkTaniTakip.ajax", desc: "Elektronik Hasta Kartı tanı bilgisi listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetEhkHizmetTakip: IService = { path: "hbys-web/ws/poliklinik/getEhkHizmetTakip.ajax", desc: "Elektronik Hasta Kartı hizmet bilgisi listesini getirir", appTipi: "YURT_ICI" };
  //#endregion

  //#region Ağız Değerlendirme
  public IC_GetAgizDegerlendirmeDetay: IService = { path: "hbys-web/ws/servis/getAgizDegerlendirmeDetay.ajax", desc: "Hemşire bakım işlemlerinde ağız değerlendime listesini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAgizDegerlendimeDetay: IService = { path: "hbys-web/ws/servis/saveOrUpdateAgizDegerlendimeDetay.ajax", desc: "Hemşire bakım işlemlerinde ağız değerlendime kaydeder", appTipi: "YURT_ICI" };
  public IC_RemoveAgizDegerlendirmeDetay: IService = { path: "hbys-web/ws/servis/removeAgizDegerlendirmeDetay.ajax", desc: "Hemşire bakım işlemlerinde ağız değerlendime formu silme işlemi", appTipi: "YURT_ICI" };
  //#endregion

  //#region Ameliyat Hazırlık
  public IC_GetHemsireAmeliyatHazirliklar: IService = { path: "hbys-web/ws/acil/getHemsireAmeliyatHazirliklar.ajax", desc: "Hemşire ameliyat hazırlıklar listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHemsireAmeliyatHazirlikDetaylar: IService = { path: "hbys-web/ws/acil/getHemsireAmeliyatHazirlikDetaylar.ajax", desc: "Hemşire ameliyat hazırlık faaliyetler listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHemsireAmeliyatHazirliklar: IService = { path: "hbys-web/ws/acil/saveOrUpdateHemsireAmeliyatHazirliklar.ajax", desc: "Hemşire ameliyat hazırlık kayıt formu", appTipi: "YURT_ICI" };
  public IC_GetLookUpDetayHemsireFaliyetDet: IService = { path: "hbys-web/ws/acil/getLookUpDetayHemsireFaliyetDet.ajax", desc: "Hemşire ameliyat hazırlık faaliyet lookup detay", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHemsireAmeliyatHazirlikDetaylar: IService = { path: "hbys-web/ws/acil/saveOrUpdateHemsireAmeliyatHazirlikDetaylar.ajax", desc: "Hemşire ameliyat hazırlık faaliyet ekleme işlemi", appTipi: "YURT_ICI" };
  //#endregion

  //#region Eğitim İhtiyacı
  public IC_GetEgitimKonusu: IService = { path: "hbys-web/ws/egitim/getEgitimKonusu.ajax", desc: "Kaydedilmiş eğitim listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveEgitimKonusu: IService = { path: "hbys-web/ws/egitim/saveEgitimKonusu.ajax", desc: "Yeni eğitim kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveEgitimIhtiyacPlan: IService = { path: "hbys-web/ws/egitim/removeEgitimIhtiyacPlan.ajax", desc: "Listeden eğitim silme işlemi", appTipi: "YURT_ICI" };
  public IC_GetEgitimKonusuSiraNo: IService = { path: "hbys-web/ws/egitim/getEgitimKonusuSiraNo.ajax", desc: "Seçlen eğitimin sıra numarasını döner", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateEgitimKonusuSiraTanim: IService = { path: "hbys-web/ws/egitim/saveOrUpdateEgitimKonusuSiraTanim.ajax", desc: "Eğitim sıra numarasını değiştirir", appTipi: "YURT_ICI" };
  //#endregion

  //#region Eğitim İhtiyacı
  public IC_GetVizitTaburcuEgitimler: IService = { path: "hbys-web/ws/acil/getVizitTaburcuEgitimler.ajax", desc: "Hasta taburcu ve eğitim listesini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVizitTaburcuEgitimler: IService = { path: "hbys-web/ws/acil/saveOrUpdateVizitTaburcuEgitimler.ajax", desc: "Hasta taburcu ve eğitim ekleme işlemi", appTipi: "YURT_ICI" };
  //#endregion


  //#region Gebelik Bilgi Takip
  public IC_GetHastaGebelikler: IService = { path: "hbys-web/ws/servis/getHastaGebelikler.ajax", desc: "Gebelik listesini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaGebelik: IService = { path: "hbys-web/ws/servis/saveOrUpdateHastaGebelik.ajax", desc: "Gebelik bildirimi form kayıt", appTipi: "YURT_ICI" };
  public IC_DeleteHastaGebelik: IService = { path: "hbys-web/ws/servis/deleteHastaGebelik.ajax", desc: "Gebelik bildirimi silme", appTipi: "YURT_ICI" };
  public IC_GetHastaGebelikIzlemler: IService = { path: "hbys-web/ws/servis/getHastaGebelikIzlemler.ajax", desc: "Gebelik İzlem listesi", appTipi: "YURT_ICI" };
  public IC_GetRiskDurum: IService = { path: "hbys-web/ws/servis/getRiskDurum.ajax", desc: "Gebelik İzlem listesi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaGebelikIzlem: IService = { path: "hbys-web/ws/servis/saveOrUpdateHastaGebelikIzlem.ajax", desc: "Gebelik izlem kaydetme", appTipi: "YURT_ICI" };
  public IC_RemoveGebeIzlem: IService = { path: "hbys-web/ws/servis/removeGebeIzlem.ajax", desc: "Gebelik izlem sil", appTipi: "YURT_ICI" };
  public IC_GetHastaGebelikSonuclar: IService = { path: "hbys-web/ws/servis/getHastaGebelikSonuclar.ajax", desc: "Gebelik Sonuc Datası", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaGebelikSonuc: IService = { path: "hbys-web/ws/servis/saveOrUpdateHastaGebelikSonuc.ajax", desc: "Gebelik Sonuc kaydet", appTipi: "YURT_ICI" };
  public IC_DeleteGebelikSonuc: IService = { path: "hbys-web/ws/servis/deleteGebelikSonuc.ajax", desc: "Gebelik Sonuc sil", appTipi: "YURT_ICI" };
  public IC_GetGebelikBebek: IService = { path: "hbys-web/ws/servis/getGebelikBebek.ajax", desc: "Gebeliklik Sonuc doğan bebekler listesi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateGebelikBebek: IService = { path: "hbys-web/ws/servis/saveOrUpdateGebelikBebek.ajax", desc: "Gebeliklik Sonuc doğan bebekler Kayıt", appTipi: "YURT_ICI" };
  public IC_DeleteBebek: IService = { path: "hbys-web/ws/servis/deleteBebek.ajax", desc: "Kayıtlı bebeği silme", appTipi: "YURT_ICI" };
  public IC_GetLohusaIzlemler: IService = { path: "hbys-web/ws/servis/getLohusaIzlemler.ajax", desc: "Gebekilge ait lohusa izlem", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateLohusaIzlem: IService = { path: "hbys-web/ws/servis/saveOrUpdateLohusaIzlem.ajax", desc: "Lohusa izlem Kayıt", appTipi: "YURT_ICI" };
  public IC_RemoveLohusaIzlem: IService = { path: "hbys-web/ws/servis/removeLohusaIzlem.ajax", desc: "Lohusa izlem silme", appTipi: "YURT_ICI" };

  //#endregion

  //#region Randevu
  public IC_GetRandevuOnaylama: IService = { path: "hbys-web/ws/randevu/getRandevuOnaylama.ajax", desc: "Randevu listesini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Başhekim ilaç rapor
  public IC_GetIlacRaporlari: IService = { path: "hbys-web/ws/saglikKurulu/getIlacRaporlari.ajax", desc: "Raporları listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaSaglikRaporDoktorListesi: IService = { path: "hbys-web/ws/saglikKurulu/getHastaSaglikRaporDoktorListesi.ajax", desc: "Raporları listeler", appTipi: "YURT_ICI" };
  public IC_GetMedulaERaporBashekimOnayXml: IService = { path: "hbys-web/ws/saglikKurulu/getMedulaERaporBashekimOnayXml.ajax", desc: "Rapor xml döner", appTipi: "YURT_ICI" };
  public IC_IlacRaporuBashekimOnay: IService = { path: "hbys-web/ws/saglikKurulu/ilacRaporuBashekimOnay.ajax", desc: "İmzalı rapor kaydeder", appTipi: "YURT_ICI" };
  public IC_MalzemeRaporuBashekimOnay: IService = { path: "hbys-web/ws/saglikKurulu/malzemeRaporuBashekimOnay.ajax", desc: "İmzalı rapor kaydeder", appTipi: "YURT_ICI" };
  public IC_GetMedulaERaporBashekimOnayRedXml: IService = { path: "hbys-web/ws/saglikKurulu/getMedulaERaporBashekimOnayRedXml.ajax", desc: "Rapor red xml döner", appTipi: "YURT_ICI" };
  public IC_SetOnayIptalByBashekim: IService = { path: "hbys-web/ws/saglikKurulu/setOnayIptalByBashekim.ajax", desc: "Rapor red xml döner", appTipi: "YURT_ICI" };
  //#endregion


  //#region Ölüm Bildirim Formları
  public IC_LoadHastaOlumTanilar: IService = { path: "hbys-web/ws/poliklinik/loadHastaOlumTanilar.ajax", desc: "Ölüm bildirim formlarında ölüm tanı listi getirir", appTipi: "YURT_ICI" };
  public IC_LoadKonumlar: IService = { path: "hbys-web/ws/ayaktan/loadKonumlar.ajax", desc: "Ölüm yeri konumlarını getirir(il,ilçe,bucak,köy,mahalle)", appTipi: "YURT_ICI" };
  public IC_GetHastaAdresBilgileriByHastaId: IService = { path: "hbys-web/ws/poliklinik/getHastaAdresBilgileriByHastaId.ajax", desc: "Ölüm formlarında adres bilgilerini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaOlum: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateHastaOlum.ajax", desc: "Ölüm formu kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_GetHastaOlumFormlari: IService = { path: "hbys-web/ws/poliklinik/getHastaOlumFormlari.ajax", desc: "Kayıtlı ölüm formlarını getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaOlumBebekForm: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateHastaOlumBebekForm.ajax", desc: "Bebek ölüm formu kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaOlumAnneForm: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateHastaOlumAnneForm.ajax", desc: "Anne ölüm formu kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_GetHastaOlumTaniNedenEslestirmeGrid: IService = { path: "hbys-web/ws/poliklinik/getHastaOlumTaniNedenEslestirmeGrid.ajax", desc: "Ölüm tanı neden listesini çeker", appTipi: "YURT_ICI" };
  public IC_DeleteHastaOlumFormlari: IService = { path: "hbys-web/ws/poliklinik/deleteHastaOlumFormlari.ajax", desc: "Hasta ölüm formları silme işlemi", appTipi: "YURT_ICI" };
  //#endregion

  //#region Raporlar
  public IC_GetTekHekimRaporuBilgileri: IService = { path: "hbys-web/ws/saglikKurulu/getTekHekimRaporuBilgileri.ajax", desc: "Tek hekim rapor listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetBransPersoneller: IService = { path: "hbys-web/ws/poliklinik/getBransPersoneller.ajax", desc: "Tek hekim raporunda branş personelleri getirir", appTipi: "YURT_ICI" };
  public IC_GetRaporNedenleri: IService = { path: "hbys-web/ws/saglikKurulu/getRaporNedenleri.ajax", desc: "Tek hekim raporunda rapor nedenlerini getirir", appTipi: "YURT_ICI" };
  public IC_GetEk5EFListesi: IService = { path: "hbys-web/ws/stok/getEk5EFListesi.ajax", desc: "Tek hekim raporunda SUT kod listesini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTekHekimRaporu: IService = { path: "hbys-web/ws/saglikKurulu/saveOrUpdateTekHekimRaporu.ajax", desc: "Tek hekim rapor kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveTekHekimRaporu: IService = { path: "hbys-web/ws/saglikKurulu/removeTekHekimRaporu.ajax", desc: "Tek hekim rapor kayıt silme işlemi", appTipi: "YURT_ICI" };
  public IC_GetUcHekimRaporuBilgileri: IService = { path: "hbys-web/ws/saglikKurulu/getUcHekimRaporuBilgileri.ajax", desc: "Üç hekim rapor listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetDoktorForBirimler: IService = { path: "hbys-web/ws/stat/getDoktorForBirimler.ajax", desc: "Üç hekim raporda doktor listesi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateUcHekimRaporu: IService = { path: "hbys-web/ws/saglikKurulu/saveOrUpdateUcHekimRaporu.ajax", desc: "Üç hekim raporu ekleme işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveUcHekimRaporu: IService = { path: "hbys-web/ws/saglikKurulu/removeUcHekimRaporu.ajax", desc: "Üç hekim rapor kayıt silme işlemi", appTipi: "YURT_ICI" };
  //#endregion

  //#region Yatış Onay
  public IC_GetYatisServisler: IService = { path: "hbys-web/ws/yatis/getYatisServisler.ajax", desc: "Yatırılacak servis listesini çeker", appTipi: "YURT_ICI" };
  public IC_LoadBinalar: IService = { path: "hbys-web/ws/binalar/loadBinalar.ajax", desc: "Yatış onayda bina listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetServisVeBosYataklar: IService = { path: "hbys-web/ws/yatis/getServisVeBosYataklar.ajax", desc: "Yatış onayda boş servis ve yatak listesini", appTipi: "YURT_ICI" };
  public IC_GetYatisOnayYatakDurumlariByBirimId: IService = { path: "hbys-web/ws/yatis/getYatisOnayYatakDurumlariByBirimId.ajax", desc: "Boş yatak listesini çeker", appTipi: "YURT_ICI" };
  public IC_HastaYatisOnaylama: IService = { path: "hbys-web/ws/yatis/hastaYatisOnaylama.ajax", desc: "Hasta yatış onayla servisi", appTipi: "YURT_ICI" };
  //#endregion

  //#region Epikriz
  public IC_GetEpikrizIslemleri: IService = { path: "hbys-web/ws/poliklinik/getEpikrizIslemleri.ajax", desc: "Epikriz listesini çeker", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateEpikrizIslemleri: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateEpikrizIslemleri.ajax", desc: "Epikriz kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_GetLookUpDetayByLookUpId2: IService = { path: "hbys-web/ws/lookup/getLookUpDetayByLookUpId2.ajax", desc: "Yd Kan ürünleri listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetEpikrizDetaylar: IService = { path: "hbys-web/ws/poliklinik/getEpikrizDetaylar.ajax", desc: "Epikriz detayını çeker", appTipi: "YURT_ICI" };
  public IC_DeleteEpikrizIslemleri: IService = { path: "hbys-web/ws/poliklinik/deleteEpikrizIslemleri.ajax", desc: "Epikriz rapor silme işlemi", appTipi: "YURT_ICI" };
  public IC_GetEpikrizTeslimBilgileri: IService = { path: "hbys-web/ws/poliklinik/getEpikrizTeslimBilgileri.ajax", desc: "Epikriz raporlarını tesim alanların listesini çeker", appTipi: "YURT_ICI" };
  public IC_GenericPasifById: IService = { path: "hbys-web/ws/genericPasifById.ajax", desc: "Epikriz raporlarını tesim alanlar listesinden eleman silme", appTipi: "YURT_ICI" };
  //#endregion

  //#region Kan ve Kan Ürünleri Transfüzyon İzlem Formu
  public IC_GetIsteklerFromKanBankasi: IService = { path: "hbys-web/ws/kanBankasiTR/getIsteklerFromKanBankasi.ajax", desc: "Kan istek form listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetKanRezervasyonBilgileri: IService = { path: "hbys-web/ws/kanBankasiTR/getKanRezervasyonBilgileri.ajax", desc: "Kan rez. bilgilerini çeker", appTipi: "YURT_ICI" };
  public IC_GetHastayaCikilanKanListesi: IService = { path: "hbys-web/ws/kanBankasiTR/getHastayaCikilanKanListesi.ajax", desc: "Hastaya çıkılan kan listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetTransfuzyonOncesiKontrol: IService = { path: "hbys-web/ws/poliklinik/getTransfuzyonOncesiKontrol.ajax", desc: "Kan transfüzyon öncesi kontrol bilgilerini çeker", appTipi: "YURT_ICI" };
  public IC_GetSelectTransfuzyonOncesiKontrol: IService = { path: "hbys-web/ws/poliklinik/getSelectTransfuzyonOncesiKontrol.ajax", desc: "Kan transfüzyon öncesi kontrol bilgilerini çeker", appTipi: "YURT_ICI" };
  public IC_RemoveTransfuzyonKontrol: IService = { path: "hbys-web/ws/poliklinik/removeTransfuzyonKontrol.ajax", desc: "Kan transfüzyon siler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTransfuzyonOncesiKontrolOnay: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTransfuzyonOncesiKontrolOnay.ajax", desc: "Kan transfüzyon öncesi kontrol kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetTransfuzyonIzlem: IService = { path: "hbys-web/ws/poliklinik/getTransfuzyonIzlem.ajax", desc: "Kan transfüzyon izlem listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTransfuzyonIzlem: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTransfuzyonIzlem.ajax", desc: "Kan transfüzyon izlem kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveTransfuzyonIzlem: IService = { path: "hbys-web/ws/poliklinik/removeTransfuzyonIzlem.ajax", desc: "Kan transfüzyon izlem siler.", appTipi: "YURT_ICI" };
  public IC_GetTransfuzyonKanReaksiyon: IService = { path: "hbys-web/ws/poliklinik/getTransfuzyonKanReaksiyon.ajax", desc: "Kan transfüzyon reaksiyon listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTransfuzyonKanReaksiyon: IService = { path: "hbys-web/ws/poliklinik/saveOrUpdateTransfuzyonKanReaksiyon.ajax", desc: "Kan transfüzyon reaksiyon listesini kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveTransfuzyonKanReaksiyon: IService = { path: "hbys-web/ws/poliklinik/removeTransfuzyonKanReaksiyon.ajax", desc: "Kan transfüzyon izlem siler.", appTipi: "YURT_ICI" };
  //#endregion

  //#region Yatak
  public IC_GetOdaYataklarListesi: IService = { path: "hbys-web/ws/yatan/getOdaYataklarListesi.ajax", desc: "Yatak değiştirde yatak listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetYatakliBirimler: IService = { path: "hbys-web/ws/yatan/getYatakliBirimler.ajax", desc: "Yatak değiştir kısmında birim listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetOdalarByBirimId: IService = { path: "hbys-web/ws/yatan/getOdalarByBirimId.ajax", desc: "Yatak değiştir kısmında oda listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHastaYatakHareketleri: IService = { path: "hbys-web/ws/yatan/getHastaYatakHareketleri.ajax", desc: "Yatak değiştir hasta yatak hareket listesini çeker", appTipi: "YURT_ICI" };
  public IC_YatakBosalt: IService = { path: "hbys-web/ws/yatan/yatakBosalt.ajax", desc: "İlgili yatağı boşaltma işlemi", appTipi: "YURT_ICI" };
  public IC_RezervYatak: IService = { path: "hbys-web/ws/yatan/rezervYatak.ajax", desc: "Seçilen yatağı rezerve etme işlemi", appTipi: "YURT_ICI" };
  public IC_RezervYatakIptal: IService = { path: "hbys-web/ws/yatan/rezervYatakIptal.ajax", desc: "Rezerve olan yatağın rezerve iptal işlemi", appTipi: "YURT_ICI" };
  public IC_HastaYatakKaydet: IService = { path: "hbys-web/ws/yatan/hastaYatakKaydet.ajax", desc: "hasta yatak kaydetme işlemi", appTipi: "YURT_ICI" };
  public IC_HastaYatakDegistir: IService = { path: "hbys-web/ws/yatan/hastaYatakDegistir.ajax", desc: "yatak değiştirme işlemi", appTipi: "YURT_ICI" };
  public IC_HastaYatakIptal: IService = { path: "hbys-web/ws/yatan/hastaYatakIptal.ajax", desc: "yatış iptal işlemi", appTipi: "YURT_ICI" };
  public IC_GetHastaRefakatciBilgileri: IService = { path: "hbys-web/ws/servis/getHastaRefakatciBilgileri.ajax", desc: "Refakatçi bilgilerini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region sevk işlemleri
  public IC_GetVizitBazliKurumIciSevkler: IService = { path: "hbys-web/ws/servis/getVizitBazliKurumIciSevkler.ajax", desc: "Yatak değiştirde yatak listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetSevkIslemlerBirimlerHastaKabul: IService = { path: "hbys-web/ws/ayaktan/getSevkIslemlerBirimlerHastaKabul.ajax", desc: "Kurum içi sevk yaparken birim listesini çeker", appTipi: "YURT_ICI" };
  public IC_GetHastaAnaTaniByVizitHareketId: IService = { path: "hbys-web/ws/poliklinik/getHastaAnaTaniByVizitHareketId.ajax", desc: "Ana tanıyı çeker", appTipi: "YURT_ICI" };
  public IC_CheckYogunBakim: IService = { path: "hbys-web/ws/servis/checkYogunBakim.ajax", desc: "check yoğun bakım", appTipi: "YURT_ICI" };
  public IC_GetPlanlanipUygulanmayanTedaviler: IService = { path: "hbys-web/ws/servis/getPlanlanipUygulanmayanTedaviler.ajax", desc: "Uygulanmayan tedavilerin olup olmadığını getirir", appTipi: "YURT_ICI" };
  public IC_GetUtsZorunluOlupBildirilmeyenler: IService = { path: "hbys-web/ws/servis/getUtsZorunluOlupBildirilmeyenler.ajax", desc: "Uts kontrol", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKurumIciSevkForm: IService = { path: "hbys-web/ws/servis/saveOrUpdateKurumIciSevkForm.ajax", desc: "Kurum içi sevk kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_DeleteSelectedKurumIciSevk: IService = { path: "hbys-web/ws/servis/deleteSelectedKurumIciSevk.ajax", desc: "Kurum içi sevk iptal işlemi", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKurumIciSevkDetayBilgi: IService = { path: "hbys-web/ws/servis/saveOrUpdateKurumIciSevkDetayBilgi.ajax", desc: "Kurum içi sevk detay bilgi formu update işlemi", appTipi: "YURT_ICI" };
  public IC_GetKurumIciSevkDetayBilgi: IService = { path: "hbys-web/ws/servis/getKurumIciSevkDetayBilgi.ajax", desc: "Kurum içi sevk detay bilgi formu çeker", appTipi: "YURT_ICI" };
  //#endregion


  //#region vki
  public IC_GetHastaVkiDegerler: IService = { path: "hbys-web/ws/poliklinik/getHastaVkiDegerler.ajax", desc: "Kayıtlı vki kayıt listesini döner", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVkiDegerler: IService = { path: "hbys-web/ws/acil/saveOrUpdateVkiDegerler.ajax", desc: "Vki kayıt işlemi", appTipi: "YURT_ICI" };
  //#endregion


  //#region nütrisyon
  public IC_GetNutrisyonFormlari: IService = { path: "hbys-web/ws/tanimlama/getNutrisyonFormlari.ajax", desc: "Nütrisyon kayıt listesini döner", appTipi: "YURT_ICI" };
  public IC_DeleteNutrisyonFormu: IService = { path: "hbys-web/ws/tanimlama/deleteNutrisyonFormu.ajax", desc: "Nütrisyon silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateNutrisyonForm: IService = { path: "hbys-web/ws/tanimlama/saveOrUpdateNutrisyonForm.ajax", desc: "Nütrisyon kayıt", appTipi: "YURT_ICI" };
  //#endregion



  //#region muayeneIslemleri
  public IC_HastaCagir: IService = { path: "hbys-web/ws/poliklinik/hastaCagir.ajax", desc: "Nütrisyon kayıt listesini döner", appTipi: "YURT_ICI" };
  public IC_SetMuayeneZamani: IService = { path: "hbys-web/ws/poliklinik/setMuayeneZamani.ajax", desc: "Muayene başlat,başlat iptal,bitir,bitir iptal işlemi", appTipi: "YURT_ICI" };

  //#endregion

  public IC_SysNetENabizErisim: IService = { path: "hbys-web/ws/sysNetENabiz/sysNetENabizErisim.ajax", desc: "Hasta için Enabiz url döner", appTipi: "YURT_ICI" };
  public IC_GetVizitIstatistik: IService = { path: "hbys-web/ws/poliklinik/getVizitIstatistik.ajax", desc: "Pokliklinik istatistik data döner", appTipi: "YURT_ICI" };

  //#region Cihaz Modulu
  public IC_GetAllCihazlar: IService = { path: "hbys-web/ws/cihaz/getAllCihazlar.ajax", desc: "Cihaz listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetDemirbaslarByRfidNo: IService = { path: "hbys-web/ws/cihaz/getDemirbaslarByRfidNo.ajax", desc: "Rfid no ya göre demirbaş döner.", appTipi: "YURT_ICI" };
  public IC_GetAllArizalarForGrid: IService = { path: "hbys-web/ws/cihaz/getAllArizalarForGrid.ajax", desc: "Cihaz Arızalarını döner.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAriza: IService = { path: "hbys-web/ws/cihaz/saveOrUpdateAriza.ajax", desc: "Cihaz Arızalarını döner.", appTipi: "YURT_ICI" };
  public IC_RemoveArizaBildirim: IService = { path: "hbys-web/ws/cihaz/removeArizaBildirim.ajax", desc: "Cihaz Arızalarını döner.", appTipi: "YURT_ICI" };
  public IC_GetBirimlerYetkili: IService = { path: "hbys-web/ws/cihaz/getBirimlerYetkili.ajax", desc: "Birime  göre yetkili teknikbirim döner", appTipi: "YURT_ICI" };
  public IC_GetBirimlerYetkiliOmk: IService = { path: "hbys-omk/ws/cihaz/getBirimlerYetkili.ajax", desc: "Birime  göre yetkili teknikbirim döner", appTipi: "YURT_ICI" };

  public IC_GetCihazlar: IService = { path: "hbys-web/ws/cihaz/getCihazlar.ajax", desc: "Bildirim ve Birime göre,CihazId göre cihaz listedi döner", appTipi: "YURT_ICI" };
  public IC_GetArizaTurleriForDestek: IService = { path: "hbys-web/ws/cihaz/getArizaTurleriForDestek.ajax", desc: "Bildirim ve Birime göre,CihazId göre cihaz listedi döner", appTipi: "YURT_ICI" };
  public IC_GetArizaNedenleri: IService = { path: "hbys-web/ws/cihaz/getArizaNedenleri.ajax", desc: "Arıza nedenleri döner arızaTuruId", appTipi: "YURT_ICI" };
  public IC_GetAllBakimlarForGrid: IService = { path: "hbys-web/ws/cihaz/getAllBakimlarForGrid.ajax", desc: "Bakım listesi getirir", appTipi: "YURT_ICI" };
  public IC_GetChecklistDetayByPlanId: IService = { path: "hbys-web/ws/cihaz/getChecklistDetayByPlanId.ajax", desc: "Kontrol listesi getirme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateBkdPlanDetay: IService = { path: "hbys-web/ws/cihaz/saveOrUpdateBkdPlanDetay.ajax", desc: "Bakım plan detay kaydetme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKontrolList: IService = { path: "hbys-web/ws/cihaz/saveOrUpdateKontrolList.ajax", desc: "Bakım kontrol listesi kaydetme", appTipi: "YURT_ICI" };
  public IC_AddDocCihaz: IService = { path: "/api/cihaz-dosya", desc: "Cihaz dosya kaydetme", appTipi: "YURT_ICI" };
  public IC_GetDocumentList: IService = { path: "hbys-web/ws/dmDocument/getDocumentList.ajax", desc: "Doküman listesi getirir.", appTipi: "YURT_ICI" };
  public IC_DeleteDocument: IService = { path: "hbys-web/ws/dmDocument/deleteDocument.ajax", desc: "Doküman siler.", appTipi: "YURT_ICI" };
  //#endregion

  //#region demirbaş Modulu
  public IC_GetAnaDepolarYetki: IService = { path: "hbys-web/ws/stok/getAnaDepolarYetki.ajax", desc: "Demirbas depo listesi", appTipi: "YURT_ICI" };
  public IC_GetDemirbasFislerComboHQL: IService = { path: "hbys-web/ws/demirbas/getDemirbasFislerComboHQL.ajax", desc: "Demirbas Fis listesi", appTipi: "YURT_ICI" };
  public IC_GetDemirbaslarHQL: IService = { path: "hbys-web/ws/demirbas/getDemirbaslarHQL.ajax", desc: "Demirbas listesi", appTipi: "YURT_ICI" };
  public IC_GetSiradakiZimmetNoByBirimId: IService = { path: "hbys-web/ws/stok/getSiradakiZimmetNoByBirimId.ajax", desc: "Sıradaki fis no getirir", appTipi: "YURT_ICI" };
  public IC_GetTumPersonellerCombo: IService = { path: "hbys-web/ws/stok/getTumPersonellerCombo.ajax", desc: "Personelleri döner", appTipi: "YURT_ICI" };
  public IC_GetTumBirimlerCombo: IService = { path: "hbys-web/ws/stok/getTumBirimlerCombo.ajax", desc: "Birimleri getirir", appTipi: "YURT_ICI" };
  public IC_GetHastaListesiByTedaviTipi: IService = { path: "hbys-web/ws/stok/getHastaListesiByTedaviTipi.ajax", desc: "Hasta listesi getirir", appTipi: "YURT_ICI" };
  public IC_GetMkysOrtakAlanCombo: IService = { path: "hbys-web/ws/mkys/getMkysOrtakAlanCombo.ajax", desc: "Mkys ortak alanları getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateZimmetYap: IService = { path: "hbys-web/ws/demirbas/saveOrUpdateZimmetYap.ajax", desc: "demirbaşı Zimmet Kaydı yapar", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDemirbaslarSecili: IService = { path: "hbys-web/ws/demirbas/saveOrUpdateDemirbaslarSecili.ajax", desc: "seçili demirbaşı kaydeder", appTipi: "YURT_ICI" };
  public IC_GetMahalBilgileri: IService = { path: "hbys-web/ws/demirbas/getMahalBilgileri.ajax", desc: "Mahal bilgisine göre demirbaşları listeler", appTipi: "YURT_ICI" };
  public IC_GetDemirbasHareketHQL: IService = { path: "hbys-web/ws/demirbas/getDemirbasHareketHQL.ajax", desc: "Demirbaş zimmet detaylarını gösterir", appTipi: "YURT_ICI" };
  public IC_GetRfIdNo: IService = { path: "hbys-web/ws/demirbas/getRfIdNo.ajax", desc: "Demirbaş id'sine göre demirbaşın rfId'sini getirir.", appTipi: "YURT_ICI" };
  public IC_GetDemirbasByRfId: IService = { path: "hbys-web/ws/demirbas/getDemirbasByRfId.ajax", desc: "Demirbaş rfId'sine göre demirbaşları getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDemirbasRfIdSayim: IService = { path: "hbys-web/ws/demirbas/saveOrUpdateDemirbasRfIdSayim.ajax", desc: "Sayım aktarım işlemini yapar.", appTipi: "YURT_ICI" };
  public IC_AddDocument: IService = { path: "/hbys-web/ws/dmDocument/addDocument.ajax", desc: "Demirbaş rfId'sine göre demirbaşları getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDayanikliTasinirlar: IService = { path: "hbys-web/ws/demirbas/saveOrUpdateDayanikliTasinirlar.ajax", desc: "Demirbaş bilgilerini kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetRfidSayimlar: IService = { path: "hbys-web/ws/demirbas/getRfidSayimlar.ajax", desc: "Demirbaş sayım listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetRfidSayimDetaylariExcel: IService = { path: "hbys-omk/ws/demirbas/getRfidSayimDetaylariExcelBase64.ajax", desc: "Sayım listesinin excel formatını indirir.", appTipi: "YURT_ICI" };
  public IC_GetRfidSayimDetaylar: IService = { path: "hbys-omk/ws/demirbas/getRfidSayimDetaylar.ajax", desc: "Demirbaş sayım detay getirir.", appTipi: "YURT_ICI" };
  public IC_GetLookupOmk: IService = { path: "hbys-omk/ws/getLookup.ajax", desc: "Omk lookup getirir.", appTipi: "YURT_ICI" };

  public IC_GetZimmetBaslikHQL: IService = { path: "hbys-web/ws/demirbas/getZimmetBaslikHQL.ajax", desc: "Zimmetleri getirir", appTipi: "YURT_ICI" };
  public IC_ZimmetBaslikMkysGonder: IService = { path: "hbys-web/ws/mkys/zimmetBaslikMkysGonder.ajax", desc: "depoId butceTipi zimmetBaslikId  mkys Zimmetleri gönder", appTipi: "YURT_ICI" };
  public IC_ZimmetDetayMkysSil: IService = { path: "hbys-web/ws/mkys/zimmetDetayMkysSil.ajax", desc: "demirbasHareketBaslikId mkys Zimmetleri sil", appTipi: "YURT_ICI" };
  public IC_ZimmetBaslikMkysİptal: IService = { path: "hbys-web/ws/mkys/zimmetBaslikMkysİptal.ajax", desc: "demirbasHareketBaslikId mkys Zimmetleri iptal", appTipi: "YURT_ICI" };
  public IC_DeleteAndUpdateZimmetBaslik: IService = { path: "hbys-web/ws/demirbas/deleteAndUpdateZimmetBaslik.ajax", desc: "rowData zimmet Sil ", appTipi: "YURT_ICI" };
  public IC_UpdateZimmetBaslikVeDetay: IService = { path: "hbys-web/ws/demirbas/updateZimmetBaslikVeDetay.ajax", desc: "rowData zimmet iptal", appTipi: "YURT_ICI" };
  public IC_GetDemirbaslarHQLOmk: IService = { path: "hbys-omk/ws/demirbas/getDemirbaslarHQL.ajax", desc: "demirbaşları getirir(omk).", appTipi: "YURT_ICI" };
  //#endregion

  //#region numune alma/numune modulu
  public IC_GetNumuneKabulHastalar: IService = { path: "hbys-web/ws/lbs/numuneKabul/getNumuneKabulHastalar.ajax", desc: "Hasta listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SetNumuneAlmaKabulTeslim: IService = { path: "hbys-web/ws/lbs/numuneKabul/setNumuneAlmaKabulTeslim.ajax", desc: "Numune alım işlemi yapar.", appTipi: "YURT_ICI" };
  public IC_SetNumuneAlmaKabulTeslimIptal: IService = { path: "hbys-web/ws/lbs/numuneKabul/setNumuneAlmaKabulTeslimIptal.ajax", desc: "Numune alım işlemini iptal eder.", appTipi: "YURT_ICI" };
  public IC_GetBirimlerByUserId: IService = { path: "hbys-web/ws/lbs/numuneKabul/getBirimlerByUserId.ajax", desc: "Numune alım birim listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetIslemTuru: IService = { path: "hbys-web/ws/lbs/numuneKabul/getIslemTuru.ajax", desc: "İşlem Türü listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SetNumuneAlimKanTablet: IService = { path: "hbys-web/ws/lbs/mobil/setNumuneAlimKanTablet.ajax", desc: "Numune alım işlemi yapar.", appTipi: "YURT_ICI" };
  public IC_LaboratuvarNumuneHastaCagir: IService = { path: "lis-web/ws/entegrasyon/laboratuvarNumuneHastaCagir.ajax", desc: "Hasta çağırma.", appTipi: "YURT_ICI" };
  public IC_GetKanTabletSiradakiHasta: IService = { path: "hbys-web/ws/lbs/numuneKabul/getKanTabletSiradakiHasta.ajax", desc: "Hasta çağırma.", appTipi: "YURT_ICI" };

  //#endregion

  //#region sürüm notları
  public IC_GetSurumNotlariBilgileriDashboard: IService = { path: "hbys-web/ws/surumNotlariMerkezdenArama/getSurumNotlariBilgileriDashboard.ajax", desc: "Seçilen sürümün notlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetSurumNotlariModulListDashboard: IService = { path: "hbys-web/ws/surumNotlariMerkezdenArama/getSurumNotlariModulListDashboard.ajax", desc: "Seçilen sürümün modül listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetSonSurumList: IService = { path: "hbys-web/ws/surumNotlariMerkezdenArama/getSonSurumList.ajax", desc: "Sürüm listesini getirir.", appTipi: "YURT_ICI" };
  public IC_ReadSurumNotuDetaylar: IService = { path: "hbys-web/ws/surumNotlariMerkezdenArama/readSurumNotuDetaylar.ajax", desc: "Sürüm notunu okundu olarak değiştirir.", appTipi: "YURT_ICI" };
  //#endregion

  //#region personel online eğitim
  public IC_GetEgitimAlanlarList: IService = { path: "hbys-web/ws/egitim/getEgitimAlanlarList.ajax", desc: "Eğitim alanları listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetQuizOnTestler: IService = { path: "hbys-web/ws/egitim/getQuizOnTestler.ajax", desc: "Soru listesini getirir.", appTipi: "YURT_ICI" };
  public IC_TestSoruSiklariList: IService = { path: "hbys-web/ws/egitim/testSoruSiklariList.ajax", desc: "Soru şıkları listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateQuizPersOnTestBitir: IService = { path: "hbys-web/ws/egitim/saveOrUpdateQuizPersOnTestBitir.ajax", desc: "Soru şıkları listesini getirir.", appTipi: "YURT_ICI" };
  public IC_EgitimDosyaList: IService = { path: "hbys-web/ws/egitim/egitimDosyaList.ajax", desc: "Eğitim dokümanlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetPdksPersoneller: IService = { path: "hbys-web/ws/egitim/getPdksPersoneller.ajax", desc: "Personel listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateQuizPersOnTestSik: IService = { path: "hbys-web/ws/egitim/saveOrUpdateQuizPersOnTestSik.ajax", desc: "Şık kaydeder.", appTipi: "YURT_ICI" };
  public IC_EgitimDosyaDownloadBase64: IService = { path: "hbys-web/ws/egitim/egitimDosyaDownloadBase64.ajax", desc: "Şık kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetEgitimdeZorunluAktifAnketler: IService = { path: "hbys-web/ws/personelSicil/getEgitimdeZorunluAktifAnketler.ajax", desc: "Anketleri getirir.", appTipi: "YURT_ICI" };
  public IC_GetPersonelListesi: IService = { path: "hbys-web/ws/personelSicil/getPersonelListesi.ajax", desc: "Personel listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetPersonelBilgileri: IService = { path: "hbys-web/ws/personelSicil/getPersonelBilgileri.ajax", desc: "Personel listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateQuizPersDokuman: IService = { path: "hbys-web/ws/egitim/saveOrUpdateQuizPersDokuman.ajax", desc: "Dokuman incelendi.", appTipi: "YURT_ICI" };

  //#endregion

  //#region doktor performans takip
  public IC_GetYeniPerformansTakipSistemi: IService = { path: "hbys-web/ws/performans/getYeniPerformansTakipSistemi.ajax", desc: "Doktor performans listesini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region hemşire yoğun bakım
  public IC_GetHastaPozisyonCarki: IService = { path: "hbys-web/ws/yogunbakim/getHastaPozisyonCarki.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark listesi.", appTipi: "YURT_ICI" };
  public IC_GetHastaPozisyonCarkiDetay: IService = { path: "hbys-web/ws/yogunbakim/getHastaPozisyonCarkiDetay.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark detay listesi.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaPozisyonCarki: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateHastaPozisyonCarki.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_RemoveHastaPozisyonCarki: IService = { path: "hbys-web/ws/yogunbakim/removeHastaPozisyonCarki.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark silme işlemi.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaPozisyonCarkiDetay: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateHastaPozisyonCarkiDetay.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark detay kayıt işlemi.", appTipi: "YURT_ICI" };
  public IC_RemoveHastaPozisyonCarkiDetay: IService = { path: "hbys-web/ws/yogunbakim/removeHastaPozisyonCarkiDetay.ajax", desc: "Hemşirelik işlemleri yoğun bakım hasta pozisyon çark detay silme işlemi.", appTipi: "YURT_ICI" };
  //#endregion

  //#region mayi izlem
  public IC_GetMayiIzlemAcit: IService = { path: "hbys-web/ws/yogunbakim/getMayiIzlemAcit.ajax", desc: "Mayi izlem kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_RemoveMayiIzlemAcit: IService = { path: "hbys-web/ws/yogunbakim/removeMayiIzlemAcit.ajax", desc: "Mayi izlem kaydı siler.", appTipi: "YURT_ICI" };
  public IC_GetMayiAdiWithTur: IService = { path: "hbys-web/ws/yogunbakim/getMayiAdiWithTur.ajax", desc: "Mayi türlerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveMayiIzlemAcitDetay: IService = { path: "hbys-web/ws/yogunbakim/saveMayiIzlemAcitDetay.ajax", desc: "Mayi formunu kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetMayiIzlemAcitDetayById: IService = { path: "hbys-web/ws/yogunbakim/getMayiIzlemAcitDetayById.ajax", desc: "Mayi detay listesini getirir.", appTipi: "YURT_ICI" };
  public IC_RemoveMayiIzlemAcitDetay: IService = { path: "hbys-web/ws/yogunbakim/removeMayiIzlemAcitDetay.ajax", desc: "Mayi izlem detay kaydı siler.", appTipi: "YURT_ICI" };
  public IC_UpdateMayiIzlemAcitDetayById: IService = { path: "hbys-web/ws/yogunbakim/updateMayiIzlemAcitDetayById.ajax", desc: "Mayi izlem detay günceller.", appTipi: "YURT_ICI" };
  //#endregion

  //#region ehu onay
  public IC_GetEhuRaporlari: IService = { path: "hbys-web/ws/stok/getEhuRaporlari.ajax", desc: "Ehu raporlarını getirir.", appTipi: "YURT_ICI" };
  public IC_LoadTanilarEhu: IService = { path: "hbys-web/ws/stok/loadTanilarEhu.ajax", desc: "Ehu tanılarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetEhuDoktorlariCombo: IService = { path: "hbys-web/ws/stok/getEhuDoktorlariCombo.ajax", desc: "Ehu doktor listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaBilgileriEhu: IService = { path: "hbys-web/ws/stok/getHastaBilgileriEhu.ajax", desc: "Ehu hasta bilgilerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateEhuRaporu: IService = { path: "hbys-web/ws/stok/saveOrUpdateEhuRaporu.ajax", desc: "Ehu rapor kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetEhuIlaclariCombo: IService = { path: "hbys-web/ws/stok/getEhuIlaclariCombo.ajax", desc: "İlaç listesi getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateOnayIptalEhuRaporu: IService = { path: "hbys-web/ws/tedavi/saveOrUpdateOnayIptalEhuRaporu.ajax", desc: "Ehu rapor onayını iptal eder.", appTipi: "YURT_ICI" };
  //#endregion

  //#region nütrisyon onay
  public IC_GetNutrisyonOnayListe: IService = { path: "hbys-web/ws/eczane/getNutrisyonOnayListe.ajax", desc: "Nütrisyon onay listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveorUpdateNutrisyonOnay: IService = { path: "hbys-web/ws/eczane/saveorUpdateNutrisyonOnay.ajax", desc: "Nütrisyon onay kaydeder.", appTipi: "YURT_ICI" };
  public IC_SaveorUpdateNutrisyonReddet: IService = { path: "hbys-web/ws/eczane/saveorUpdateNutrisyonReddet.ajax", desc: "Nütrisyon onay reddeder.", appTipi: "YURT_ICI" };
  //#endregion

  //#region ameliyat ve doğum istek
  public IC_GetAmeliyatIstekler: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatIstekler.ajax", desc: "Ameliyat listesini getirir", appTipi: "YURT_ICI" };
  public IC_RemoveAmeliyatIstekDetay: IService = { path: "hbys-web/ws/ameliyat/removeAmeliyatIstekDetay.ajax", desc: "Ameliyat kaydı siler", appTipi: "YURT_ICI" };
  public IC_GetAmeliyatlar: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatlar.ajax", desc: "Ameliyat ve doğum listesini getirir", appTipi: "YURT_ICI" };
  public IC_LoadYetkiliBirimler: IService = { path: "hbys-web/ws/poliklinik/loadYetkiliBirimler.ajax", desc: "Servis listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetAmeliyatMasasiList: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatMasasiList.ajax", desc: "Ameliyat masası listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetTibbiCihazlarByBirimId: IService = { path: "hbys-web/ws/tibbiRapor/getTibbiCihazlarByBirimId.ajax", desc: "Cihaz listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetMedulaMalzemeler: IService = { path: "hbys-web/ws/saglikKurulu/getMedulaMalzemeler.ajax", desc: "Malzeme listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetMedulaIlaclar: IService = { path: "hbys-web/ws/erecete/getMedulaIlaclar.ajax", desc: "İlaç listesini getirir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAmeliyatIstek: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateAmeliyatIstek.ajax", desc: "İlaç listesini getirir", appTipi: "YURT_ICI" };
  //#endregion

  //#region Lab KDS
  public IC_CheckKlinikKarar: IService = { path: "hbys-web/ws/klinikKarar/checkKlinikKarar.ajax", desc: "Klinik karar listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetPersonelByBirimId: IService = { path: "hbys-web/ws/ameliyat/getPersonelByBirimId.ajax", desc: "Personel listesini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateKliniktenAyrilmadanOnce: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateKliniktenAyrilmadanOnce.ajax", desc: "Kontrol listesi kaydeder.", appTipi: "YURT_ICI" };

  //#endregion

  //#region harizmi risk işlemler
  public IC_GetHarizmiRiskForm: IService = { path: "hbys-web/ws/harizmiRiskForm/getHarizmiRiskForm.ajax", desc: "Harizmi risk listeleme", appTipi: "YURT_ICI" };
  public IC_RemoveHarizmiRiskForm: IService = { path: "hbys-web/ws/harizmiRiskForm/removeHarizmiRiskForm.ajax", desc: "Harizmi risk kayıtlarını silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHarizmiRiskForm: IService = { path: "hbys-web/ws/harizmiRiskForm/saveOrUpdateHarizmiRiskForm.ajax", desc: "Harizmi risk formu kaydetme", appTipi: "YURT_ICI" };
  //#endregion

  //#region ağrı değerlendirme hemşire kds işlemler
  public IC_GetHemsireKds: IService = { path: "hbys-web/ws/hemsireKds/getHemsireKds.ajax", desc: "Hemşire KDS listeleme", appTipi: "YURT_ICI" };
  public IC_RemoveHemsireKds: IService = { path: "hbys-web/ws/hemsireKds/removeHemsireKds.ajax", desc: "Hemşire KDS kayıtlarını silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHemsireKds: IService = { path: "hbys-web/ws/hemsireKds/saveOrUpdateHemsireKds.ajax", desc: "KDS formu kaydetme", appTipi: "YURT_ICI" };
  //#endregion

  //#region hemşire anamnez işlemler

  public IC_GetGirisKullanicilar: IService = { path: "hbys-web/ws/acil/getGirisKullanicilar.ajax", desc: "Hemisre anemnez giris listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetCikisKullanicilar: IService = { path: "hbys-web/ws/acil/getCikisKullanicilar.ajax", desc: "Hemisre anamnez Çıkış listesini getirir", appTipi: "YURT_ICI" };
  public IC_GetSurekliKullanilanIlaclar: IService = { path: "hbys-web/ws/acil/getSurekliKullanilanIlaclar.ajax", desc: "Hastanın sürekli kullandığı ilaçları getirir", appTipi: "YURT_ICI" };
  public IC_GetVerilenMalzemeListesir: IService = { path: "hbys-web/ws/acil/getVerilenMalzemeListesi.ajax", desc: "Hastaya verilen ilaç malzemeleri getirir", appTipi: "YURT_ICI" };
  public IC_SaveAnamnez: IService = { path: "hbys-web/ws/acil/saveAnamnez.ajax", desc: "Hemşire anemnez güncelleme kayıt işlemi", appTipi: "YURT_ICI" };
  public IC_RemoveAnamnez: IService = { path: "hbys-web/ws/acil/removeAnamnez.ajax", desc: "Hemşire anemnez güncelleme kayıt işlemi", appTipi: "YURT_ICI" };


  //#endregion

  //#region hasta dosya işlemler
  public IC_GetHastaIslemDokumanlari: IService = { path: "hbys-web/ws/hastaIslemDokumanlari/getHastaIslemDokumanlari.ajax", desc: "Hasta dosya listeleme", appTipi: "YURT_ICI" };
  public IC_GetDoktorlar: IService = { path: "hbys-web/ws/poliklinik/getDoktorlar.ajax", desc: "Doktor listeleme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaIslemDokumanlari: IService = { path: "hbys-web/ws/hastaIslemDokumanlari/saveOrUpdateHastaIslemDokumanlari.ajax", desc: "Dosya kaydetme", appTipi: "YURT_ICI" };
  public IC_AddDoc: IService = { path: "/api/hasta-dosya", desc: "Dosya kaydetme", appTipi: "YURT_ICI" };
  public IC_AddDoc2: IService = { path: "/api/hasta-dosya2", desc: "Dosya kaydetme", appTipi: "YURT_ICI" };

  public IC_DeleteHastaIslemDokumanlari: IService = { path: "hbys-web/ws/hastaIslemDokumanlari/deleteHastaIslemDokumanlari.ajax", desc: "Dosya silme", appTipi: "YURT_ICI" };
  public IC_PrewiewDocument: IService = { path: "hbys-web/ws/dmDocument/prewiewDocument.ajax", desc: "Dosya görüntüleme", appTipi: "YURT_ICI" };
  public IC_GetDocumentBase64String: IService = { path: "hbys-web/ws/dmDocument/getDocumentBase64String.ajax", desc: "Dosya görüntüleme Base64String", appTipi: "YURT_ICI" };


  //#endregion

  //#region Erisim Logs
  public IC_ErisimLogs: IService = { path: "api/erisim-logs", desc: "erişim logları listeler", appTipi: "YURT_ICI" };
  public IC_GetPerosnelBilgileri: IService = { path: "api/getPerosnelBilgileri", desc: "Perosnel Bilgilerini Çeker", appTipi: "YURT_ICI" };
  //#endregion

  //#region Hasta Vizit Hareket İşlemler
  public IC_GetVizitlerByHastaId: IService = { path: "hbys-web/ws/vizit/getVizitlerByHastaId.ajax", desc: "Hasta Vizit listesini getirir.", appTipi: "YURT_ICI" };
  public IC_GetVizitHareketlerByVizitId: IService = { path: "hbys-web/ws/vizit/getVizitHareketlerByVizitId.ajax", desc: "Hasta Vizit hareket listesini getirir.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Reçetem İşlemler
  public IC_GetRenkliRecetePortalUrl: IService = { path: "hbys-web/ws/renkliRecete/getRenkliRecetePortalUrl.ajax", desc: "Reçete.", appTipi: "YURT_ICI" };

  //#endregion

  //#region Doktor Atama İşlemler
  public IC_GetHastaDoktorDegistir: IService = { path: "hbys-web/ws/poliklinik/hastaDoktorDegistir.ajax", desc: "Doktor atama.", appTipi: "YURT_ICI" };

  //#endregion


  //#region AKGÜN MOBİLE

  public IC_LoginAkgunMobile: IService = { path: "https://ivital.akgun.com.tr/akgun-mobile/api/authenticate", desc: "AKGÜN MOBİLE LOGİN", appTipi: "YURT_ICI" };
  public IC_LoginMobileAnka: IService = { path: "http://ivital.akgun.com.tr/akgun-mobile/api/authenticate", desc: "AKGÜN MOBİLE LOGİN", appTipi: "YURT_ICI" };



  //#endregion


  //#region Ramsey İşlemler
  public IC_GetRamseySedasyonSkalasi: IService = { path: "hbys-web/ws/yogunbakim/getRamseySedasyonSkalasi.ajax", desc: "Ramsey Form Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateRamseySedasyonSkalasi: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateRamseySedasyonSkalasi.ajax", desc: "Ramsey Sedasyon skalasını kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveRamseySedasyonSkalasi: IService = { path: "hbys-web/ws/yogunbakim/removeRamseySedasyonSkalasi.ajax", desc: "Kayıtlı Ramsey Sedasyon silme", appTipi: "YURT_ICI" };
  //#endregion


  //#region Pupil İşlemler
  public IC_GetPupilSkalasiGridBilgiler: IService = { path: "hbys-web/ws/yogunbakim/getPupilSkalasiGridBilgiler.ajax", desc: "Pupil Form Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdatePupilSkalasi: IService = { path: "hbys-web/ws/yogunbakim/savePupil.ajax", desc: "Pupil skalasını kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemovePupil: IService = { path: "hbys-web/ws/yogunbakim/removePupil.ajax", desc: "Kayıtlı Pupil silme", appTipi: "YURT_ICI" };
  //#endregion

  //#region Ödem Takip Formu
  public IC_GetOdemTakipFormu: IService = { path: "hbys-web/ws/yogunbakim/getOdemTakipFormu.ajax", desc: "Ödem Takip Form Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateOdemTakipFormu: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateOdemTakipFormu.ajax", desc: "Ödem Takip kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveOdemTakipForm: IService = { path: "hbys-web/ws/yogunbakim/removeOdemTakipForm.ajax", desc: "Ödem Takip silme", appTipi: "YURT_ICI" };
  //#endregion

  //#region Ödem Stronkids Formu
  public IC_GetStronkids: IService = { path: "hbys-web/ws/stronkids/getStronkids.ajax", desc: "Stronkids formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateStronkids: IService = { path: "hbys-web/ws/stronkids/saveOrUpdateStronkids.ajax", desc: "Stronkids formu kaydeder.", appTipi: "YURT_ICI" };
  public IC_DeleteStronkids: IService = { path: "hbys-web/ws/stronkids/deleteStronkids.ajax", desc: "Stronkids formu silme", appTipi: "YURT_ICI" };
  //#endregion

  //#region Katater Bakım Formu
  //public IC_GetQuestionAnswerUniqueValue: IService = { path: "hbys-web/ws/parameter/getQuestionAnswerUniqueValue.ajax", desc: "Katater Bakım  formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetYogunBakimSantralVenozYeni: IService = { path: "hbys-web/ws/yogunbakim/getYogunBakimSantralVenozYeni.ajax", desc: "Katater Bakım  formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateYogunBakimSantralVenozYeni: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateYogunBakimSantralVenozYeni.ajax", desc: "Katater Bakım  formu kaydeder.", appTipi: "YURT_ICI" };
  public IC_RemoveYogunBakimSantralVenozYeni: IService = { path: "hbys-web/ws/yogunbakim/removeYogunBakimSantralVenozYeni.ajax", desc: "Katater formu silme", appTipi: "YURT_ICI" };

  //#endregion

  //#region Ventilator Takibi Formu
  public IC_GetVentilatorTakibiByVizitHareketId: IService = { path: "hbys-web/ws/yogunbakim/getVentilatorTakibiByVizitHareketId.ajax", desc: "Ventilator Takibi formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetBirimVentilatorlerCombo: IService = { path: "hbys-web/ws/cihaz/getBirimVentilatorlerCombo.ajax", desc: "Ventilator Takibi formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVentilatorTakip: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateVentilatorTakip.ajax", desc: "Ventilator Takibi formu kaydeder.", appTipi: "YURT_ICI" };
  public IC_DeleteVentilator: IService = { path: "hbys-web/ws/yogunbakim/deleteVentilatorTakip.ajax", desc: "Ventilator Takibi formu silme", appTipi: "YURT_ICI" };
  public IC_GetVentilatorKullanimDurumu: IService = { path: "hbys-web/ws/yogunbakim/getVentilatorKullanimDurumu.ajax", desc: "Ventilator Kullanım Durum Takibi formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_GetVipVioOnlemeDemet: IService = { path: "hbys-web/ws/yogunbakim/getVipVioOnlemeDemet.ajax", desc: "Ventilator Takibi formu Kayıtlarını getirir.", appTipi: "YURT_ICI" };
  public IC_DeleteVipVioOnlemeDemet: IService = { path: "hbys-web/ws/yogunbakim/deleteVipVioOnlemeDemet.ajax", desc: "Vip Vio kayıt silme", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateVipVioOnlemeDemet: IService = { path: "hbys-web/ws/yogunbakim/saveOrUpdateVipVioOnlemeDemet.ajax", desc: "Ventilator VİP/ VİO Öneleme formu kaydeder.", appTipi: "YURT_ICI" };

  //#endregion

  //#region  YURT_DISI Servis Listesi
  //#endregion


  //#region Waterlow Formu
  public IC_GetWaterlowFormList: IService = { path: "hbys-web/ws/waterlow/getWaterlowFormList.ajax", desc: "Waterlow Formunda bilgileri listeler.", appTipi: "YURT_ICI" };
  public IC_GetKurumDoktorlar: IService = { path: "hbys-web/ws/waterlow/getKurumDoktorlar.ajax", desc: "İşlemi yapan doktorları listeler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateWaterlow: IService = { path: "hbys-web/ws/waterlow/saveOrUpdateWaterlow.ajax", desc: "Waterlow Formunu kaydeder.", appTipi: "YURT_ICI" };
  public IC_DeleteWaterlowFormu: IService = { path: "hbys-web/ws/waterlow/deleteWaterlow.ajax", desc: "Waterlow Formundan bilgileri siler", appTipi: "YURT_ICI" };
  public IC_GetWaterlowHesaplama: IService = { path: "hbys-web/ws/waterlow/getWaterlowHesaplama.ajax", desc: "yasaGoreBoyList,boyaGoreAgirlikList hesabı yapılmaktadır", appTipi: "YURT_ICI" }
  //#endregion

  //#region Güvenli Cerrahi
  public IC_GetAmeliyatIstekDetaylar: IService = { path: "hbys-web/ws/ameliyat/getAmeliyatIstekDetaylar.ajax", desc: "Ameliyat istek detayları listeler.", appTipi: "YURT_ICI" };
  public IC_GetGuvenliCerrahiBilgileri: IService = { path: "hbys-web/ws/ameliyat/getGuvenliCerrahiBilgileri.ajax", desc: "Güvenli cerrahi bilgileri listeler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAnesteziVerilmedenOnce: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateAnesteziVerilmedenOnce.ajax", desc: "Anestesi verilmeden öncesi formunu kaydeder.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAmeliyatKesisindenOnce: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateAmeliyatKesisindenOnce.ajax", desc: "Ameliyat kesisinden önce formunu kaydeder.", appTipi: "YURT_ICI" };
  public IC_GetAmeliyattanCikmadanOnce: IService = { path: "hbys-web/ws/ameliyat/getAmeliyattanCikmadanOnce.ajax", desc: "Ameliyattan çıkmadan önceki detayları listeler.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAmeliyattanCikmadanOnce: IService = { path: "hbys-web/ws/ameliyat/saveOrUpdateAmeliyattanCikmadanOnce.ajax", desc: "Ameliyattan çıkmadan önce formunu kaydeder.", appTipi: "YURT_ICI" };

  //#endregion


  //#region Enfeksiyon Girişis
  public IC_GetHastaEnfeksiyonBilgisi: IService = { path: "hbys-web/ws/enfeksiyon/getHastaEnfeksiyonBilgisi.ajax", desc: "Hastaya ait enfeksiyon bilgilerini listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaBilgisi: IService = { path: "hbys-web/ws/enfeksiyon/getHastaBilgisi.ajax", desc: "Seçilen hastanın Bilgilerini Listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaTanilari: IService = { path: "hbys-web/ws/enfeksiyon/getHastaTanilar.ajax", desc: "Yatış Tanılarını listeler", appTipi: "YURT_ICI" };
  public IC_GetYatanHastalik: IService = { path: "hbys-web/ws/enfeksiyon/getYatanHastalik.ajax", desc: "Yatan Hastalıkları Listeler", appTipi: "YURT_ICI" };
  public IC_GetRiskFaktorleri: IService = { path: "hbys-web/ws/enfeksiyon/getRiskFaktoru.ajax", desc: "Risk Faktörlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaEnfeksiyonDetay: IService = { path: "hbys-web/ws/enfeksiyon/getHastaEnfeksiyonDetay.ajax", desc: "Hasta Enfeksiyon Bilgilerini listeler", appTipi: "YURT_ICI" };
  public IC_GetEnfeksiyonGruplari: IService = { path: "hbys-web/ws/enfeksiyon/getEnfeksiyonGruplari.ajax", desc: "Enfeksiyon Gruplarını Listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaEnfeksiyonMikroorg: IService = { path: "hbys-web/ws/enfeksiyon/getHastaEnfeksiyonMikroorg.ajax", desc: "Hasta Enfeksiyon Mikroorganizmaları listeler", appTipi: "YURT_ICI" };
  public IC_GetHastaEnfeksiyonAnti: IService = { path: "hbys-web/ws/enfeksiyon/getHastaEnfeksiyonAnti.ajax", desc: "Hasta Enfeksiyon Antibiyotik Kullanımı Listeler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaEnfeksiyonMikroorg: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHastaEnfeksiyonMikroorg.ajax", desc: "HastaEnfeksiyon Mikroorganizmaları kaydeder", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaEnfeksiyonAnti: IService = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHastaEnfeksiyonAnti.ajax", desc: "Hasta Enfeksiyon Antibiyotik Kullanımını Kaydeder", appTipi: "YURT_ICI" };
  public IC_GetLookUpYetki: IService = { path: "hbys-web/ws/getLookUpYetkisi.ajax", desc: "Yektiler listelenir", appTipi: "YURT_ICI" };
  public IC_GetButtonReports: IService = { path: "hbys-web/ws/jas/getButtonReports.ajax", desc: "Rapor oluşturur.", appTipi: "YURT_ICI" };
  public IC_Export: IService = { path: "hbys-web/ws/jas/export.ajax", desc: "Yazdırma işlemi gerçekleştirilir", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateEnfeksiyonGirisBilgi = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateEnfeksiyonGirisBilgi.ajax", desc: "Hasta enfeksiyon Giriş bilgilerini Kaydeder", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateEnfeksiyonPasif = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateEnfeksiyonPasif.ajax", desc: "Hasta enfeksiyon giriş bilgilerini siler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaEnfeksiyonDetay = { path: "hbys-web/ws/enfeksiyon/saveOrUpdateHastaEnfeksiyonDetay.ajax", desc: "Hasta enfeksiyon gruplarını kaydeder", appTipi: "YURT_ICI" };
  public IC_AddDocumentForMobile = { path: "hbys-web/ws/dmDocument/addDocumentForMobile.ajax", desc: "Rapor bilgisi ekler", appTipi: "YURT_ICI" };
  public IC_GetDocumentForMobile = { path: "hbys-web/ws/dmDocument/getDocumentForMobile.ajax", desc: "Rapor bilgisi getirir", appTipi: "YURT_ICI" };

  //#endregion


  //#Radyoloji Bilgi Sistemi
  public IC_GetDepartmanCombo: IService = { path: "hbys-ris/ws/getDepartmanCombo.ajax", desc: "Birimleri getirir", appTipi: "YURT_ICI" };
  public IC_GetRadiologyDoctorsCombo: IService = { path: "hbys-ris/ws/getRadiologyDoctorsCombo.ajax", desc: "Radyolog Doktorlarını getirir", appTipi: "YURT_ICI" };
  public IC_GetRaporArama: IService = { path: "hbys-ris/ws/reports/getRaporArama.ajax", desc: "Rapor Arama", appTipi: "YURT_ICI" };
  public IC_GetTetkiklerCombo: IService = { path: "hbys-ris/ws/getTetkiklerCombo.ajax", desc: "Tetkikleri getirir", appTipi: "YURT_ICI" };
  public IC_GetTetkikGrubuCombo: IService = { path: "hbys-ris/ws/getTetkikGrubuCombo.ajax", desc: "Tetkik Grubunu getirir", appTipi: "YURT_ICI" };
  public IC_WadoWorkstationUrl: IService = { path: "hbys-ris/ws/ris/main/wadoWorkstationUrl.ajax", desc: "Radyoloji Görüntüsü", appTipi: "YURT_ICI" };
  public IC_FindPatientsForMainPage: IService = { path: "hbys-ris/ws/ris/main/findPatientsForMainPage.ajax", desc: "Radyoloji hasta getirir", appTipi: "YURT_ICI" };
  public IC_GetAuthorizedDepartmentForPersonel: IService = { path: "hbys-ris/ws/ris/main/getAuthorizedDepartmentForPersonel.ajax", desc: "Depo getirir", appTipi: "YURT_ICI" };
  public IC_FindPatientsRequestForMainDetailGrid: IService = { path: "hbys-ris/ws/ris/main/findPatientsRequestForMainDetailGrid.ajax", desc: "Radyoloji raporları getirir", appTipi: "YURT_ICI" };
  public IC_GetCihazlarCombo: IService = { path: "hbys-ris/ws/mobile/getCihazlarCombo.ajax", desc: "Cihazları getirir", appTipi: "YURT_ICI" };
  public IC_GetTeknisyenler: IService = { path: "hbys-ris/ws/mobile/getTeknisyenler.ajax", desc: "Teknisyenleri getirir", appTipi: "YURT_ICI" };
  public IC_PerformProcessButton: IService = { path: "hbys-ris/ws/mobile/main/performProcessButton.ajax", desc: "Radyoloji işlem kaydeder.", appTipi: "YURT_ICI" };

  //#endregion

  //#Radyoloji Güvenli Doğum
  public IC_SaveOrUpdateGuvenliDogum = { path: "hbys-web/ws/ameliyat/saveOrUpdateGuvenliDogum.ajax", desc: "Güvenli doğum kaydeder", appTipi: "YURT_ICI" };
  public IC_RemoveGuvenliDogum = { path: "hbys-web/ws/ameliyat/removeGuvenliDogum.ajax", desc: "Güvenli doğum siler", appTipi: "YURT_ICI" };
  public IC_GetGuvenliDogum: IService = { path: "hbys-web/ws/ameliyat/getGuvenliDogum.ajax", desc: "Güvenli doğum bilgileri getirir", appTipi: "YURT_ICI" };

  //#endregion

  //#İstek Teslim Transfer
  public IC_GetHastaMalzemeIstekDetaylar = { path: "hbys-web/ws/eczane/getHastaMalzemeIstekDetaylar.ajax", desc: "Malzeme istek detayları getirir.", appTipi: "YURT_ICI" };
  public IC_GetHastaMalzemeIstekIlacVeSarf = { path: "hbys-web/ws/eczane/getHastaMalzemeIstekIlacVeSarf.ajax", desc: "Hasta malzemeleri getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateTeslimBilgisi = { path: "hbys-web/ws/stok/saveOrUpdateTeslimBilgisi.ajax", desc: "Tc ile teslim kaydeder", appTipi: "YURT_ICI" };

  //#endregion

  //#region Laboratuvar Ekranı

  public IC_GetUniteTestlerAll: IService = { path: "lis-web/ws/lbs/getUniteTestlerAll.ajax", desc: "Uniteleri getirir", appTipi: "YURT_ICI" };
  public IC_GetSonucYazdirHastalarLab: IService = { path: "lis-web/ws/lbs/sonucOnay/getSonucYazdirHastalar.ajax", desc: "Hasta bilgilerini getirir", appTipi: "YURT_ICI" };
  public IC_GetHastaSonucTestlerLab: IService = { path: "lis-web/ws/lbs/sonucOnay/getHastaSonucTestler.ajax", desc: "Hasta bilgilerini getirir", appTipi: "YURT_ICI" };
  public IC_OpenSonucDosyasi: IService = { path: "lis-web/ws/lbs/sonucOnay/openSonucDosyasi.ajax", desc: "Hasta bilgilerini getirir", appTipi: "YURT_ICI" };

  public IC_GetBirimlerByBirimTipi: IService = { path: "lis-web/ws/lbs/getBirimlerByBirimTipi.ajax", desc: "Birimlşeri getirir", appTipi: "YURT_ICI" };
  public IC_GetKurumlar: IService = { path: "lis-web/ws/personelSicil/getKurumlar.ajax", desc: "Kurumları getirir", appTipi: "YURT_ICI" };
  public IC_GetUniteler: IService = { path: "lis-web/ws/lbs/getUniteler.ajax", desc: "Uniteleri getirir", appTipi: "YURT_ICI" };
  public IC_GetHastalar: IService = { path: "lis-web/ws/lbs/sonucOnay/getHastalar.ajax", desc: "Hastaları Getirir", appTipi: "YURT_ICI" };
  public IC_GetLabKullaniciKisayol: IService = { path: "lis-web/ws/lbs/getLabKullaniciKisayol.ajax", desc: "Kullanıcı kısayollarını listeler", appTipi: "YURT_ICI" };
  public IC_SetTestOnayUpdate: IService = { path: "lis-web/ws/lbs/sonucOnay/setTestOnayUpdate.ajax", desc: "Onay güncelle", appTipi: "YURT_ICI" };
  public IC_SetTestOnayIptalUpdate: IService = { path: "lis-web/ws/lbs/sonucOnay/setTestOnayIptalUpdate.ajax", desc: "Onay güncelle", appTipi: "YURT_ICI" };
  public IC_GetHastaTestler: IService = { path: "lis-web/ws/lbs/sonucOnay/getHastaTestler.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };

  public IC_GetAllBarkodlar: IService = { path: "lis-web/ws/lbs/getAllBarkodlar.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetCihazlarLab: IService = { path: "lis-web/ws/lbs/getCihazlar.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetBranslar: IService = { path: "lis-web/ws/hbys/getBranslar.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetAllDoktorlar: IService = { path: "lis-web/ws/lbs/getAllDoktorlar.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetDisLabLokasyonByKullaniciId: IService = { path: "lis-web/ws/lbs/sonucOnay/getDisLabLokasyonByKullaniciId.ajax", desc: "Hasta testlerini listeler", appTipi: "YURT_ICI" };
  public IC_GetNstForUrl: IService = { path: "hbys-web/ws/poliklinik/getNstForUrl.ajax", desc: "Nst görüntüler", appTipi: "YURT_ICI" };
  public IC_ShowDocumentFromLibrary: IService = { path: "hbys-web/ws/dmDocument/showDocumentFromLibrary.ajax", desc: "Nst görüntüler", appTipi: "YURT_ICI" };

  //ADEM
  public IC_GetDocumentListForMobile: IService = { path: "hbys-web/ws/dmDocument/getDocumentListForMobile.ajax", desc: "Döküman listeler", appTipi: "YURT_ICI" };
  public IC_ShowDocument: IService = { path: "hbys-web/ws/dmDocument/showDocument.ajax", desc: "Doküman görüntüler.", appTipi: "YURT_ICI" };
  //#endregin

  //DEPO İSTEK YAP SERVİSLER
  public IC_GetBirimlerByKullaniciYetkiTBS: IService = { path: "tbs-web/ws/stok/getBirimlerByKullaniciYetki.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetTumBirimlerComboTBS: IService = { path: "tbs-web/ws/stok/getTumBirimlerCombo.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetLookupTBS: IService = { path: "tbs-web/ws/getLookup.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetMalzemelerStokHQL: IService = { path: "tbs-web/ws/stok/getMalzemelerStokHQL.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetKunyeNoByMalzemeId: IService = { path: "tbs-web/ws/eczane/getKunyeNoByMalzemeId.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetDepoIstekleriMevcutByIsteyenDepoId: IService = { path: "tbs-web/ws/stok/getDepoIstekleriMevcutByIsteyenDepoId.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetDepoIstekMaksimumMiktarKontrol: IService = { path: "tbs-web/ws/stok/getDepoIstekMaksimumMiktarKontrol.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDepoIstekler: IService = { path: "tbs-web/ws/stok/saveOrUpdateDepoIstekler.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetDepoIstekleriHQL: IService = { path: "tbs-web/ws/stok/getDepoIstekleriHQL.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_RemoveDepoIstekYap: IService = { path: "tbs-web/ws/stok/removeDepoIstekYap.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDepoIstekYapilacak: IService = { path: "tbs-web/ws/stok/saveOrUpdateDepoIstekYapilacak.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_GetMuadilListesi: IService = { path: "tbs-web/ws/stok/getMuadilListesi.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDepoStokKabul: IService = { path: "tbs-web/ws/eczane/saveOrUpdateDepoStokKabul.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateDepoIstekOnayIptal: IService = { path: "tbs-web/ws/stok/saveOrUpdateDepoIstekOnayIptal.ajax", desc: "Depo listeler", appTipi: "YURT_ICI" };

  //#endregin
  //ANKET CEVAPLA SERVİSLER
  public IC_LoadKullanicilar: IService = { path: "hbys-web/ws/kullanicilar/loadKullanicilar.ajax", desc: "Ankeleri getirir.", appTipi: "YURT_ICI" };
  public IC_GetGelenAnketler: IService = { path: "hbys-web/ws/personelSicil/getGelenAnketler.ajax", desc: "Ankeleri getirir.", appTipi: "YURT_ICI" };
  public IC_AnketCevapIptal: IService = { path: "hbys-web/ws/personelSicil/anketCevapIptal.ajax", desc: "Anket iptal.", appTipi: "YURT_ICI" };
  public IC_GetAnketIcerik: IService = { path: "hbys-web/ws/personelSicil/getAnketIcerik.ajax", desc: "Anket içeriklerini getirir.", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateAnketCevap: IService = { path: "hbys-web/ws/personelSicil/saveOrUpdateAnketCevap.ajax", desc: "Anketi kayıt.", appTipi: "YURT_ICI" };

  public IC_GetAnketTanimlamalar: IService = { path: "hbys-web/ws/personelSicil/getAnketTanimlamalar.ajax", desc: "Anketi kayıt.", appTipi: "YURT_ICI" };
  public IC_GetSoruTanimlama: IService = { path: "hbys-web/ws/personelSicil/getSoruTanimlama.ajax", desc: "Anketi kayıt.", appTipi: "YURT_ICI" };
  public IC_GetAnketCevapIstatistik: IService = { path: "hbys-web/ws/personelSicil/getAnketCevapIstatistik.ajax", desc: "Anketi kayıt.", appTipi: "YURT_ICI" };

  //#endregin

  //SMS DOGRULAMA KODU GÖNDERME
  public IC_SmsDogrulamaKod: IService = { path: "/api/post-dogrulama-sms-gonder", desc: "Sms gonder", appTipi: "YURT_ICI" };

  //#Biyometrik İmza Servisleri
  // public IC_addDocumentForMobile: IService = { path: "hbys-web/ws/dmDocument/addDocumentForMobile.ajax", desc: "İmzalanmış Döküman Gönderme", appTipi: "YURT_ICI" };
  // public IC_getDocumentForMobile: IService = { path: "hbys-web/ws/dmDocument/getDocumentForMobile.ajax", desc: "Pdf alma servisi", appTipi: "YURT_ICI" };

  //#vizit takip islemleri
  public IC_GetViziteAitBasvuruTakipler: IService = { path: "hbys-web/ws/fatura/getViziteAitBasvuruTakipler.ajax", desc: "vizite ait başvuru takipleri", appTipi: "YURT_ICI" };
  public IC_GetVizitAyrintiliBilgiByVizitId: IService = { path: "hbys-web/ws/vizit/getVizitAyrintiliBilgiByVizitId.ajax", desc: "vizite ait başvuru takipleri", appTipi: "YURT_ICI" };
  public IC_LoadKurumlar: IService = { path: "hbys-web/ws/kurum/loadKurumlar.ajax", desc: "vizit ayrıntılı gösterime ait kurumlar list", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateHastaGuvenceBilgileri: IService = { path: "hbys-web/ws/vizit/saveOrUpdateHastaGuvenceBilgileri.ajax", desc: "vizit ayrıntılı gösterime ait sosyal bilgi segmenti güncelleme", appTipi: "YURT_ICI" };
  public IC_PoliklinikBilgileriGuncelle: IService = { path: "hbys-web/ws/vizit/poliklinikBilgileriGuncelle.ajax", desc: "", appTipi: "YURT_ICI" };
  public IC_GetlistObjectKayitDurumlariLog: IService = { path: "hbys-web/ws/listObjectKayitDurumlariLog.ajax", desc: "", appTipi: "YURT_ICI" };
  public IC_GetSaglikKuruluHizmetleri: IService = { path: "hbys-web/ws/ayaktan/getSaglikKuruluHizmetleri.ajax", desc: "", appTipi: "YURT_ICI" };
  public IC_TakipIslemleriMedulaTakip: IService = { path: "hbys-web/ws/fatura/medulaTakip.ajax", desc: "", appTipi: "YURT_ICI" };
  public IC_GetCocukIzlemYetkiByVizitId: IService = { path: "hbys-web/ws/vizit/getCocukIzlemYetkiByVizitId.ajax", desc: "", appTipi: "YURT_ICI" };
  public IC_GetTakiplerByKimlikNo: IService = { path: "hbys-web/ws/fatura/getTakiplerByKimlikNo.ajax", desc: "vizite ait başvuru takipleri takip ara", appTipi: "YURT_ICI" };
  public IC_UpdateTedaviTipiByTakipId: IService = { path: "hbys-web/ws/fatura/updateTedaviTipiByTakipId.ajax", desc: "vizite ait başvuru takipleri güncelleme işlemleri segmenti tedavi tivi güncelle ", appTipi: "YURT_ICI" };
  public IC_UpdateProvizyonTipiWithParams: IService = { path: "hbys-web/ws/fatura/updateProvizyonTipiWithParams.ajax", desc: "vizite ait başvuru takipleri güncelleme işlemleri segmenti provizyon tipi güncelle butonu", appTipi: "YURT_ICI" };
  public IC_GetUSSPoliceBilgileri: IService = { path: "hbys-web/ws/sysNetUss/getUSSPoliceBilgileri.ajax", desc: "vizite ait başvuru takipleri başvuru işlemleri segmenti poliçe bilgileri listele", appTipi: "YURT_ICI" };
  public IC_SaveOrUpdateBasvuruBilgileri: IService = { path: "hbys-web/ws/vizit/saveOrUpdateBasvuruBilgileri.ajax", desc: "vizite ait başvuru takipleri başvuru işlemleri segmenti bilgileri güncelle", appTipi: "YURT_ICI" };
  public IC_UpdateVizitGelisNedeni: IService = { path: "hbys-web/ws/vizit/updateVizitGelisNedeni.ajax", desc: "vizite ait başvuru takipleri geliş işlemleri segmenti bilgileri güncelle", appTipi: "YURT_ICI" };



   
  //bebek persentil işlemleri
  public IC_BebekPersentil: IService = { path: "hbys-web/ws/persentil.ajax", desc: "Bebek persentil verilerini getirir", appTipi: "YURT_ICI" };
  public IC_SaveBebekPersentil: IService = { path: "hbys-web/ws/persentil.ajax", desc: "Bebek persentil kaydeder", appTipi: "YURT_ICI" };
  public IC_UpdateBebekPersentil: IService = { path: "hbys-web/ws/persentil.ajax/{id}", desc: "Bebek persentil günceller", appTipi: "YURT_ICI" };
  public IC_DeleteBebekPersentil: IService = { path: "hbys-web/ws/persentil.ajax/{id}", desc: "Bebek persentil kaydını siler", appTipi: "YURT_ICI" };
}
