import { Injectable } from "@angular/core";
import { Api } from "../api/api";
import { ServiceList } from "./serviceList";
import { Observable } from "rxjs";


@Injectable()
export class ServiceManager {
    appTipi: string = "YURT_ICI";// YURT_ICI, YURT_DISI
    constructor(public api: Api, public serviceList: ServiceList) {

    }

    appTipiControl() {
        if (this.appTipi === "YURT_ICI") {
            return true;
        } else {
            return false;
        }
    }

    /**
     * Oturum açma metodu Native
     * @param account Kullanıcı Bilgileri
     */
    doLogin(account: any) {
        /*  if (this.appTipiControl()) {
              return this.api.postTicket_(this.serviceList.IC_CasTicket.path, { 'username': account.username, 'password': account.password }, { 'Content-Type': 'text/plain' });
          } else {
              return false;
          }
  */
    }


    /**
    *  Kullanıcı Adına göre kurum listesini getiren metod Native
    * @param account Kullanıcı Bilgileri
    */
    getOrganization(account: any) {
        if (this.appTipiControl()) {
            return this.api.post(this.serviceList.IC_GetOrganizations.path, { 'username': account.username, 'tgt': account.tgt }, { 'Content-Type': 'text/plain' });

        } else {
            return false;
        }

    }

    /**
     * Birim Tipine göre Birimleri Getirir
     */
    getLoadBirimlerByBirimTipi(birimTipi: string, kullaniciVeBirimBazli: boolean, klinik?: any, tipi?: any): Observable<any> | boolean {
        if (this.appTipiControl()) {
            const params: any = {
                birimTipi: birimTipi,
                kullaniciVeBirimBazli: kullaniciVeBirimBazli,
                tipi: tipi
            };
    
            if (klinik) {
                params.klinik = klinik; // Klinik bilgisi isteğe bağlı olarak eklenir
            }
    
            // API çağrısı
            return this.api.get2(this.serviceList.IC_GetLoadBirimlerByBirimTipi.path, params);
        } else {
            return false; // Uygulama tipi kontrolünden geçmezse false döner
        }
    }

    /**
     * Gruplu iç içe listeleri döndürür.
     * @param lookUpTreeId_ tree Id
     * @param node_  grup ID
     */
    getLookUpTreeData(lookUpTreeId_?: any, node_?: any) {
        if (this.appTipiControl()) {

            return this.api.get2(this.serviceList.IC_GetLookUpTreeData.path, { lookUpTreeId: lookUpTreeId_, node: node_ });

        } else {
            return false;
        }
    }

    /**
     * Order ilaç plan listesi getirir
     */
    getTedaviPlanlariYalin(account: any, vizitId: any, aramaTarihi: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetTedaviPlanlariYalin.path, { vizitId: vizitId, aramaTarihi: aramaTarihi, start: start, limit: limit });
        } else {
            return false
        }
    }


    /* hasta id ye gore alarm listelerini döndürür.
      * @param patientId_ hasta Id
      */
    getPatientAlarmsData(patientId_?: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetPatientAlarmsData.path, { hastaId: patientId_, tipi: 3 });
        } else {
            return false;
        }
    }

    /**
    * Order ilaç listesi getirir
    */
    getMalzemelerSikkullanilanYalin(params: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMalzemelerSikkullanilanYalin.path, params);
        } else {
            return false;
        }
    }

    /**
    * Yaşam bulguları listesi getirir
    */
    getVizitYasamBulgular(hastaId: any, vizitId: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetVizitYasamBulgular.path, { hastaId: hastaId, vizitId: vizitId, vizitHareketId: vizitHareketId });
        } else {
            return false;
        }
    }

    /*
    * ID ye göre lookupları çeker
    */
    getLookup(lookupId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetLookup.path, { lookupId: lookupId });
        } else {
            return false;
        }
    }


    getLookupOmk(lookupId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetLookupOmk.path, { lookupId: lookupId });
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi Devam ettirme
    */
    resumeSelectedOrder(tedaviPlaniId: any, vizitHareketId: any, vizitHareketiFarkliIslemUyarildi: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_ResumeSelectedOrder.path,
                {
                    tedaviPlaniId: tedaviPlaniId,
                    vizitHareketId: vizitHareketId,
                    vizitHareketiFarkliIslemUyarildi: vizitHareketiFarkliIslemUyarildi
                });
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi silme
    */
    removeSelectedOrder(tedaviPlaniId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveSelectedOrder.path, { tedaviPlaniId: tedaviPlaniId });
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi durdur
    */
    stopSelectedOrder(orderDurdurModel: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_StopSelectedOrder.path, {
                tedaviPlaniId: orderDurdurModel.tedaviPlaniId,
                durdurmaNedeni: orderDurdurModel.durdurmaNedeni,
                durdurmaAciklama: orderDurdurModel.durdurmaAciklama,
                kanUrunuMu: orderDurdurModel.kanUrunuMu
            });
            /*return this.api.post(this.serviceList.IC_StopSelectedOrder.path +
                "?tgt=" + account.tgt +
                "&username=" + account.username +
                "&tedaviPlaniId=" + orderDurdurModel.tedaviPlaniId +
                "&durdurmaNedeni=" + orderDurdurModel.durdurmaNedeni +
                "&durdurmaAciklama=" + orderDurdurModel.durdurmaAciklama +
                "&kanUrunuMu=" + orderDurdurModel.kanUrunuMu, {}
                );*/
        } else {
            return false;
        }

    }

    /*
    * Order Tedavi eklemede günübirlik depoları getirir
    */
    getGunubirlikIstekDepolar(birimId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetGunubirlikIstekDepolar.path, { birimId: birimId }
            );
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi eklemede günübirlik olmayan depoları getirir
    */
    getMedikalIlacDepolar(birimId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMedikalIlacDepolar.path, { birimId: birimId }
            );
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi eklemede malzeme tiplerini getirir.
    */
    getMalzemeTipiComboHQL(query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMalzemeTipiComboHQL.path, { query: query });
        } else {
            return false;
        }
    }

    /*
    * Order Tedavi yeni tedavi eklemeyi sağlar.
    */
    saveOrUpdateHastayaTedaviUygula(yeniOrderEkleModel: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateHastayaTedaviUygula.path, {
                dataArr: JSON.stringify(yeniOrderEkleModel.dataArr),
                data: JSON.stringify(yeniOrderEkleModel.data),
                signedData: yeniOrderEkleModel.signedData,
                tedaviUygulamaTuru: yeniOrderEkleModel.tedaviUygulamaTuru,
                hastaIstekKarsiladanGelen: yeniOrderEkleModel.hastaIstekKarsiladanGelen,
                withDrug: yeniOrderEkleModel.withDrug,
                cikisTuru: yeniOrderEkleModel.cikisTuru
            });
        } else {
            return false;
        }
    }

    /*
    * Anamnez Modülünde Klinik verilerinde bulgular,Klinik izlem,karar,öneriler bölümündeki verileri getirir.
    */
    getKlinikAnemnezler(vizitHareketId: any, metinTipi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetKlinikAnemnezler.path, {
                vizitHareketId: vizitHareketId,
                metinTipi: metinTipi
            });
        } else {
            return false;
        }
    }


    /*
   * birimId ye göre yetkili personelleri döner
   */
    loadBirimPersoneller(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadBirimPersoneller.path, param);
            /* if (tip != null) {
                 /*return this.api.post(this.serviceList.IC_LoadBirimPersoneller.path + "?tgt=" + account.tgt +
                 "&username=" + account.username +
                 "&birimId=" + birimId +
                 "&tipi="+tip,
                 {});
                 return this.api.get2(this.serviceList.IC_LoadBirimPersoneller.path, {
                     birimId: birimId,
                     tipi: tip
                 });

             } else {
                 /*
                 return this.api.post(this.serviceList.IC_LoadBirimPersoneller.path + "?tgt=" + account.tgt +
                 "&username=" + account.username +
                 "&birimId=" + birimId,
                 {});
                 return this.api.get2(this.serviceList.IC_LoadBirimPersoneller.path, {
                     birimId: birimId
                 });
             }*/

        } else {
            return false;
        }
    }

    /*
    * Anamnez Modülünde acil telefon numaralarını getirir.
    */
    getHastaAcilTelefonlar(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHastaAcilTelefonlar.path, {
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }

    /*
    * Anamnez Modülünde yakınması, hikayesi ve tanıyı getirir.
    */
    getSikayeHikayet(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetSikayeHikayet.path, {
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }

    /*
    * Sık kullanılan metin listesini getirir.
    */
    getSikKullanilanMetinler(sikkullanTipi: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_GetSikKullanilanMetinler.path, {
                sikkullanTipi: sikkullanTipi
            });
        } else {
            return false;
        }
    }

    /*
    * Sık kullanılan metinlere yeni bir metin ekleme.
    */
    saveOrUpdateSikKullanilanMetinler(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateSikKullanilanMetinler.path, {
                data: JSON.stringify(data)
            });
        } else {
            return false;
        }
    }

    /*
    * Sık kullanılan metinlerden seçili olanı siler.
    */
    removeSikKullanilanMetinler(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_RemoveSikKullanilanMetinler.path, {
                data: JSON.stringify(data)
            });
        } else {
            return false;
        }
    }

    /*
    * Yakınma,Hikaye,tanı kaydetme
    */
    saveOrUpdateKlinikAnemnezYakinmaHikaye(data: any, doktorId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateKlinikAnemnezYakinmaHikaye.path, {
                data: JSON.stringify(data),
                doktorId: doktorId
            });
        } else {
            return false;
        }
    }

    /*
   * Bulgular,Klinik izlem,uygulanan tedavi,karar,öneriler ekleme
   */
    saveOrUpdateKlinikAnemnez(data: any, doktorId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateKlinikAnemnez.path, {
                data: JSON.stringify(data),
                doktorId: doktorId
            });
        } else {
            return false;
        }
    }

    /**
     * generic silme işlemi işlemler
     * @param clazz
     * @param id
     */
    genericRemoveById(clazz: any, id: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GenericRemoveById.path, {
                clazz: clazz,
                id: id
            });
        } else {
            return false;
        }
    }

    /**
    * klinik veriler sayfasındaki tanı bölümündeki tanı aktarma işlemi
    * @param vizitHareketId
    */
    getTanilarByVizitHareketId(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetTanilarByVizitHareketId.path, {
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş anamnez formunda operasyonlar sayfasındaki listeyi çeker.
     * @param hastaId
     */
    getOperasyonAnemnezler(hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetOperasyonAnemnezler.path, {
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
     * Geçmiş  Protez Ortez sayfasındaki listeyi çeker.
     * @param hastaId
     */
    getProtezOrtez(hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetProtezOrtez.path, {
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş anamnezde düzenli kullanılan ilaçları çeker.
     * @param hastaId
     * @param start
     * @param limit
     */
    getDuzenliIlaclar(hastaId: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetDuzenliIlaclar.path, {
                start: start,
                limit: limit,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş anamnezde sürekli kullanılan cihazları çeker.
    * @param hastaId
    * @param start
    * @param limit
    */
    getSurekliKullanilanCihaz(hastaId: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetSurekliKullanilanCihaz.path, {
                start: start,
                limit: limit,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş anamnezde anamnez eklerken tanı çeker.
    * @param taniModel(cinsiyet,bildirimiZorunlu,kronikHastalik,start,limit,query)
    */
    loadTanilar(taniModel: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadTanilar.path, {
                cinsiyet: taniModel.cinsiyet,
                bildirimiZorunlu: taniModel.cinsibildirimiZorunluyet,
                kronikHastalik: taniModel.kronikHastalik,
                start: taniModel.start,
                limit: taniModel.limit,
                query: taniModel.query,
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş anamnezde operasyon eklemede operasyon listi çeker.
     * @param operasyonModel(start,limit,hizmetTurleri,query)
     */
    loadSelectiveHizmetler(operasyonModel: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadSelectiveHizmetler.path, {
                start: operasyonModel.start,
                limit: operasyonModel.limit,
                hizmetTurleri: operasyonModel.hizmetTurleri,
                query: operasyonModel.query,
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş anamnezde ortez eklemede ortez listi çeker.
    * @param start
    * @param limit
    * @param query
     */
    getOrtezProtezComboHQL(start: any, limit: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetOrtezProtezComboHQL.path, {
                start: start,
                limit: limit,
                query: query,
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş anamnezde ilaç eklemede ilaç listi çeker.
    * @param start
    * @param limit
    * @param query
     */
    getAllMedicines(start: any, limit: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAllMedicines.path, {
                start: start,
                limit: limit,
                query: query,
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş anamnezde alerji eklemede alerji listi çeker
   * @param lookUpId
   * @param start
   * @param limit
   * @param query
    */
    getAlerjiIdCombo(lookUpId: any, start: any, limit: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAlerjiIdCombo.path, {
                lookUpId: lookUpId,
                start: start,
                limit: limit,
                query: query,
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş Anamnezde anamnez sil
    * @param hastaVizitAnamnezTaniId
    * @param action
     */
    deleteAnemnezGecmisGrid(hastaVizitAnamnezTaniId: any, action: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_DeleteAnemnezGecmisGrid.path, {

                hastaVizitAnamnezTaniId: hastaVizitAnamnezTaniId,
                action: action,
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş Anamnezde geçmiş anamnez ekle
    * @param data
     */
    saveOrUpdateTaniAnemnezler(data: any) {
        if (this.appTipiControl()) {
             // return this.api.get2(this.serviceList.IC_SaveOrUpdateTaniAnemnezler.path, {
                return this.api.postMethod(this.serviceList.IC_SaveOrUpdateTaniAnemnezler.path, {

                data: JSON.stringify(data),
            });
        } else {
            return false;
        }
    }

    /**
     * Gelişmiş Anamnezde operasyon ekle
    * @param data
     */
    saveOrUpdateOperasyonAnemnezler(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateOperasyonAnemnezler.path, {
                data: JSON.stringify(data),
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş Anamnezde operasyon ekle
    * @param data
    * @param vizitHareketId
    * @param hastaId
     */
    saveOrUpdateProtezOrtez(data: any, vizitHareketId: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateProtezOrtez.path, {
                data: JSON.stringify(data),
                vizitHareketId: vizitHareketId,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş Anamnezde operasyon ekle
    * @param data
    * @param vizitHareketId
    * @param hastaId
     */
    saveOrUpdateMedicines(data: any, vizitHareketId: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateMedicines.path, {
                data: JSON.stringify(data),
                vizitHareketId: vizitHareketId,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
   * Gelişmiş Anamnezde operasyon ekle
   * @param data
   * @param vizitHareketId
   * @param hastaId
    */
    saveOrUpdateKullanilanCihaz(data: any, vizitHareketId: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateKullanilanCihaz.path, {
                data: JSON.stringify(data),
                vizitHareketId: vizitHareketId,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş Anamnezde alışkanlıklar özel testler update işlemi
    * @param data
     */
    saveOrUpdateAnemnezForm(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateAnemnezForm.path, {
                data: JSON.stringify(data),
            });
        } else {
            return false;
        }
    }

    /**
    * Gelişmiş Anamnezde alışkanlıklar özel testler bilgilerini getirir.
    * @param vizitHareketId
     */
    getAnemnezFormBilgileri(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAnemnezFormBilgileri.path, {
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }


    /**
   * Müdahale sayfasındaki hizmet lsitesini çeker
   * @param data(start,limit,birimId,bransId,fiyatGrupId,query)
    */
    loadBransHizmetler(data: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadBransHizmetler.path, {
                start: data.start,
                limit: data.limit,
                birimId: data.birimId,
                bransId: data.bransId,
                fiyatGrupId: data.fiyatGrupId,
                query: data.query,
            });
        } else {
            return false;
        }
    }

    /**
   * Müdahale sayfasındaki alınan takip listesini çeker
   * @param vizitHareketId
    */
    loadAlinanTakiplerVizitHareketBazli(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadAlinanTakiplerVizitHareketBazli.path, {
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }

    /**
    * Müdahale sayfasındaki secilen hizmetin fiyat bilgisini çeker
    * @param hizmetId
    * @param fiyatGrupId
     */
    getFiyatByFiyatGrupId(hizmetId: any, fiyatGrupId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetFiyatByFiyatGrupId.path, {
                hizmetId: hizmetId,
                fiyatGrupId: fiyatGrupId
            });
        } else {
            return false;
        }
    }

    /**
   * Müdahale modülünde yeni bir müdahale ekleme.
   * @param data(data,vizitHareketId,bransId,sutMedulaGonderme,fazlalikAdet,hizmetMalzemeCont,hizmetSterilCont,isFaturaProcess,medulaBildirimYoksay,cihazId)
    */
    saveOrUpdateTetkikler(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateTetkikler.path, {
                data: JSON.stringify(data.data),
                vizitHareketId: data.vizitHareketId,
                bransId: data.bransId,
                sutMedulaGonderme: data.sutMedulaGonderme,
                fazlalikAdet: data.fazlalikAdet,
                hizmetMalzemeCont: data.hizmetMalzemeCont,
                hizmetSterilCont: data.hizmetSterilCont,
                isFaturaProcess: data.isFaturaProcess,
                medulaBildirimYoksay: data.medulaBildirimYoksay,
                cihazId: data.cihazId,
            });
        } else {
            return false;
        }
    }

    /**
   * Müdahale modülünde yeni bir müdahale ekleme.
   * @param hastaIslemIds
   * @param silmeNedeni
    */
    removeMultiSelectedTetkik(hastaIslemIds: any, silmeNedeni: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveMultiSelectedTetkik.path, {
                hastaIslemIds: hastaIslemIds,
                silmeNedeni: silmeNedeni,
            });
        } else {
            return false;
        }
    }

    /**
    * Müdahale listesinden dahili harici değiştir
    * @param ids
    * @param change
     */
    changeHastaMalzemeDahilHaric(ids: any, change: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_ChangeHastaMalzemeDahilHaric.path, {
                ids: JSON.stringify(ids),
                change: change
            });
        } else {
            return false;
        }
    }

    /**
    * Müdahale listesinden dahili harici değiştir
    * @param hastaIslemId
    * @param ucretliyeCevir
     */
    saveOrUpdateConvertedHastaIslem(hastaIslemId: any, ucretliyeCevir: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateConvertedHastaIslem.path, {
                hastaIslemId: hastaIslemId,
                ucretliyeCevir: ucretliyeCevir
            });
        } else {
            return false;
        }
    }

    /**
    * Müdahale listesinden seçilen item a özel durum ekle
    * @param ozelDurum
    * @param cokluOzelDurum
    * @param ids
    * @param tur
     */
    setOzelDurumGeneric(ozelDurum: any, cokluOzelDurum: any, ids: any, tur: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SetOzelDurumGeneric.path, {
                ozelDurum: ozelDurum,
                cokluOzelDurum: JSON.stringify(cokluOzelDurum),
                ids: JSON.stringify(ids),
                tur: tur
            });
        } else {
            return false;
        }
    }

    /**
    * Karar taburcuda karar listesini çeker
    * @param start
    * @param limit
    * @param vizitHareketId
     */
    getKararOnerilerByVizHarId(start: any, limit: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetKararOnerilerByVizHarId.path, {
                start: start,
                limit: limit,
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }

    /**
    * Taburcuda çıkış ana tanıyı çeker.
    * @param vizitHareketId
    * @param anaTani
    * @param basvuruTakipId
     */
    getHastaTanilar(vizitHareketId: any, anaTani: any, basvuruTakipId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHastaTanilar.path, {
                vizitHareketId: vizitHareketId,
                anaTani: anaTani,
                basvuruTakipId: basvuruTakipId,
            });
        } else {
            return false;
        }
    }

    /**
    * Taburcuda çıkış kayıt listesini çeker
    * @param vizitId
    * @param start
    * @param limit
     */
    getCikisLogKayitlari(vizitId: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetCikisLogKayitlari.path, {
                vizitId: vizitId,
                start: start,
                limit: limit,
            });
        } else {
            return false;
        }
    }

    /**
        * Karar Taburcuda listesindeki elemanı update eder.
        * @param vizitHareketMuayeneId
        * @param metin
        * @param personelId
        * @param kullaniciId
    */
    updateKararOneri(vizitHareketMuayeneId: any, metin: any, personelId: any, kullaniciId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_UpdateKararOneri.path, {
                vizitHareketMuayeneId: vizitHareketMuayeneId,
                metin: metin,
                personelId: personelId,
                kullaniciId: kullaniciId
            });
        } else {
            return false;
        }
    }

    /**
        * Karar Taburcuda listesindeki elemanı siler
        * @param vizitHareketMuayeneId
    */
    removeSelectedKararOneri(vizitHareketMuayeneId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveSelectedKararOneri.path, {
                vizitHareketMuayeneId: vizitHareketMuayeneId,
            });
        } else {
            return false;
        }
    }

    /**
     *Sık kullanılan karar listesini çeker
    */
    getKararOneriSikKullanilanlar() {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetKararOneriSikKullanilanlar.path, {

            });
        } else {
            return false;
        }
    }

    /**
     *Karar sayfasında sık kullanılan listesinde seçilen elemanı update etme işlemi
    *@param hazirMetinId
    *@param metin
    */
    updateSelectedHazirMetin(hazirMetinId: any, metin: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_UpdateSelectedHazirMetin.path, {
                hazirMetinId: hazirMetinId,
                metin: metin
            });
        } else {
            return false;
        }
    }

    /**
     *Karar sayfasında sık kullanılan listesinde seçilen elemanı silme işlemi.
    *@param hazirMetinId
    */
    removeSelectedKararOneriSikKullanilan(hazirMetinId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveSelectedKararOneriSikKullanilan.path, {
                hazirMetinId: hazirMetinId
            });
        } else {
            return false;
        }
    }

    /**
    *Karar ekranında Sık kullanılanlardan yeni bir karar ekleme işlemi
   *@param vizitHareketId
   *@param metin
   */
    saveOrUpdateKararOneri(vizitHareketId: any, metin: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateKararOneri.path, {
                vizitHareketId: vizitHareketId,
                metin: metin
            });
        } else {
            return false;
        }
    }

    /**
    *Karar ekranında Sık kullanılanlardan yeni bir karar ekleme ve sık kullanılanlara ekleme işlemi
   *@param vizitHareketId
   *@param metin
   *@param menuKodu
   */
    saveOrUpdateKararOneriAndAddSikKulanilan(vizitHareketId: any, metin: any, menuKodu: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateKararOneriAndAddSikKulanilan.path, {
                vizitHareketId: vizitHareketId,
                metin: metin,
                menuKodu: menuKodu
            });
        } else {
            return false;
        }
    }

    /**
     *Taburcu çıkış kaydet işlemi.
    *@param data(data,vizitHareketId,acilKlinikFormOnay,yesilAlanTutarOnay,adliTrafikKontrol,isControlled,isTaskYesilTriyajYap)
    */
    saveOrUpdateTaburcuFormPoliklinik(data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateTaburcuFormPoliklinik.path, {
                data: JSON.stringify(data.data),
                vizitHareketId: data.vizitHareketId,
                acilKlinikFormOnay: data.acilKlinikFormOnay,
                yesilAlanTutarOnay: data.yesilAlanTutarOnay,
                adliTrafikKontrol: data.adliTrafikKontrol,
                isControlled: data.isControlled,
                isTaskYesilTriyajYap: data.isTaskYesilTriyajYap,

            });
        } else {
            return false;
        }
    }

    /**
     *Hastanın taburcu olup olmadığını kontrol eder.
    *@param vizitHareketId
    */
    getPoliklinikTaburcu(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetPoliklinikTaburcu.path, {
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }

    /**
    *Hastanın taburcu eden kullanıcıyı çeker
    *@param vizitId
    *@param vizitHareketId
    */
    getCikisiKaydedenKullanici(vizitId: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_GetCikisiKaydedenKullanici.path, {
                vizitId: vizitId,
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        } 
    }

    /**
    *Tedavi eklemede mükerrer kayıt olup olmadığını check eder
    *@param vizitId
    *@param malzemeId
    *@param tedaviTarihi
    */
    getMukerrerTedaviKontrol(vizitId: any, malzemeId: any, tedaviTarihi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMukerrerTedaviKontrol.path, {
                vizitId: vizitId,
                malzemeId: malzemeId,
                tedaviTarihi: tedaviTarihi
            });
        } else {
            return false;
        }
    }

    /**
    *ilaç sarf ekranındaki eklenmiş ilaç sarf listeyi çeker.
    *@param start
    *@param limit
    *@param vizitId
    *@param butonParam
    *@param malzemeAdi
    */
    getHastaMalzemelerGridHQL(start: any, limit: any, vizitId: any, butonParam: any, malzemeAdi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHastaMalzemelerGridHQL.path, {
                start: start,
                limit: limit,
                vizitId: vizitId,
                butonParam: butonParam,
                malzemeAdi: malzemeAdi,
            });
        } else {
            return false;
        }
    }

    /**
   *ilaç listesinden önce ilaç depolarının listesini çeker
   *@param start
   *@param limit
   *@param query
   */
    getBirimlerByKullaniciYetki(start: any, limit: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetBirimlerByKullaniciYetki.path, {
                start: start,
                limit: limit,
                query: query,
            });
        } else {
            return false;
        }
    }

    /**
   *ilaç listesini çeker
   *@param start
   *@param limit
   *@param birimId
   *@param malzemeGrupId
   *@param hastaId
   */
    getMalzemeDepoGridHQL(start: any, limit: any, birimId: any, malzemeGrupId: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMalzemeDepoGridHQL.path, {
                start: start,
                limit: limit,
                birimId: birimId,
                malzemeGrupId: malzemeGrupId,
                hastaId: hastaId,
            });
        } else {
            return false;
        }
    }

    /**
    *Alınan takip listesini çeker.
    *@param vizitId
    */
    loadAlinanTakiplerVizitBazli(vizitId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadAlinanTakiplerVizitBazli.path, {
                vizitId: vizitId,
            });
        } else {
            return false;
        }
    }

    /**
    *Listeden seçilen ilaç sarfı ücretliye veya ücretsize çevirme işlemi.
    *@param hastaIslemId
    *@param ucretliyeCevir
    */
    saveOrUpdateConvertedHastaIslemMalzeme(hastaIslemId: any, ucretliyeCevir: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateConvertedHastaIslemMalzeme.path, {
                hastaIslemId: hastaIslemId,
                ucretliyeCevir: ucretliyeCevir
            });
        } else {
            return false;
        }
    }

    /**
    *ilaç&sarf çıkış listesinden seçilen elemanın tarihini değiştirir.
    *@param hastaIslemId
    *@param tarih
    *@param islemTarihi
    */
    saveOrUpdateIlacSarfCikisTarihByHastaIslemId(hastaIslemId: any, tarih: any, islemTarihi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateIlacSarfCikisTarihByHastaIslemId.path, {
                hastaIslemId: hastaIslemId,
                tarih: tarih,
                islemTarihi: islemTarihi
            });
        } else {
            return false;
        }
    }

    /**
    *HomeFormdaki genel kısmında kullanılacak acil müdahale ve değerlendirme form listesini çeker
    *@param hastaId
    */
    getKayitZamanlari(hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetKayitZamanlari.path, {
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
    *HomeFormda çekilen  acil müdahale ve değerlendirme form listesinin ilk elemanının değerlendirme form bilgilerini çeker.
    *@param vizitDegerlendirmeId
    */
    getAcilMudahaleFormu(vizitDegerlendirmeId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAcilMudahaleFormu.path, {
                vizitDegerlendirmeId: vizitDegerlendirmeId
            });
        } else {
            return false;
        }
    }

    /**
    *HomeFormda ki ağrı değerlendirmeyi getirir.
    *@param vizitHareketId
    *@param vizitId
    *@param farkliBirim
    *@param start
    *@param limit
    */
    getAgriDegerlendirme(vizitHareketId: any, vizitId: any, farkliBirim: any, start: any, limit: any,) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAgriDegerlendirme.path, {
                vizitHareketId: vizitHareketId,
                vizitId: vizitId,
                farkliBirim: farkliBirim,
                start: start,
                limit: limit

            });
        } else {
            return false;
        }
    }

    /**
    *Acil müdahale ve tedavi formu kaydetme işlemi
    *@param data
    *@param vizitHareketId
    *@param birimId
    *@param doktorId
    */
    saveOrUpdateAcilMudahaleFormu(data: any, vizitHareketId: any, birimId: any, doktorId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateAcilMudahaleFormu.path, {
                data: JSON.stringify(data),
                vizitHareketId: vizitHareketId,
                birimId: birimId,
                doktorId: doktorId,
            });
        } else {
            return false;
        }
    }

    /**
    *Acil müdahale ve tedavi formu kaydetme işlemi
    *@param vizitHareketId
    *@param basvuruTakipId
    */
    getVizitHareketTanilariByVizHarIdHql(vizitHareketId: any, basvuruTakipId: any,) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetVizitHareketTanilariByVizHarIdHql.path, {
                vizitHareketId: vizitHareketId,
                basvuruTakipId: basvuruTakipId,
            });
        } else {
            return false;
        }
    }

    /**
    *Tanı listesinden seçilen tanının ana tanı olarak seçer/kaldırır.
    *@param hastaTaniId
    *@param state
    */
    updateSelectedHastaTaniAnatani(hastaTaniId: any, state: any,) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_UpdateSelectedHastaTaniAnatani.path, {
                hastaTaniId: hastaTaniId,
                state: state,
            });
        } else {
            return false;
        }
    }

    /**
    *Silinecek tanının bildirim yapılmış formu olup olmadığını check eder.
    *@param hastaTaniId
    */
    getBildirimYapilmisFormlarByTani(hastaTaniId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetBildirimYapilmisFormlarByTani.path, {
                hastaTaniId: hastaTaniId,
            });
        } else {
            return false;
        }
    }
    /**
    *Listeden Seçilen tanıyı silme işlemi.
    *@param hastaTaniId
    *@param formVarmi
    *@param bildirimTani
    */
    removeSelectedTani(hastaTaniId: any, formVarmi: any, bildirimTani: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveSelectedTani.path, {
                hastaTaniId: hastaTaniId,
                formVarmi: formVarmi,
                bildirimTani: bildirimTani
            });
        } else {
            return false;
        }
    }

    /**
    *Listeden Seçilen tanıyı silme işlemi.
    *@param hastaTaniId
    *@param state
    */
    updateSelectedPrimerTani(hastaTaniId: any, state: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_UpdateSelectedPrimerTani.path, {
                hastaTaniId: hastaTaniId,
                state: state
            });
        } else {
            return false;
        }
    }

    /**
    *Tanı eklemede tanı listesinin çeker
    *@param start
    *@param limit
    *@param taniIds
    *@param yuksekRiskliTanilar
    *@param query
    */
    getSelectableTanilar(param:any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetSelectableTanilar.path, param);
        } else {
            return false;
        }
    }

    /**
    *Tanı eklemede seçilen yeni tanının kodunu sorgulama işlemi
    *@param taniKodu
    *@param modul
    *@param hastaId
    *@param bransId
    */
    getTaniByKodu(taniKodu: any, modul: any, hastaId: any, bransId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetTaniByKodu.path, {
                taniKodu: taniKodu,
                modul: modul,
                hastaId: hastaId,
                bransId: bransId
            });
        } else {
            return false;
        }
    }

    /**
    *Yeni tanı ekleme işlemi
    *@param data
    */
    saveTani(data: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveTani.path, {
                taniId: data.taniId,
                tarih: data.tarih,
                anaTani: data.anaTani,
                taniTipi: data.taniTipi,
                disEtken: data.disEtken,
                primerTani: data.primerTani,
                mg: data.mg,
                ilkTarih: data.ilkTarih,
                spirometri: data.spirometri,
                amelKont: data.amelKont,
                vizitHareketId: data.vizitHareketId,
                hastaId: data.hastaId,
                doktor: data.doktor,
                servis: data.servis,
                modulName: data.modulName,
                ozelDurum: data.ozelDurum,
                isFaturaProcess: data.isFaturaProcess,
                basvuruTakipId: data.basvuruTakipId,
                muayeneBaslangicGecNedeni: data.muayeneBaslangicGecNedeni
            });
        } else {
            return false;
        }
    }

    /**
    *Sık kullanılan tanı listesini çeker.
    *@param start
    *@param limit
    *@param taniAdi
    *@param taniKodu
    *@param aramaTipi
    */
    getSikKullanilanTanilar(start: any, limit: any, taniAdi: any, taniKodu: any, aramaTipi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetSikKullanilanTanilar.path, {
                start: start,
                limit: limit,
                taniAdi: taniAdi,
                taniKodu: taniKodu,
                aramaTipi: aramaTipi
            });
        } else {
            return false;
        }
    }

    /**
   *Sık kullanılan tanı listesinden eleman seçtikten sonra son kırılım kontrolü yapan işlem.
   *@param taniId
   *@param istisnaiGrup
   */
    isSonKirilimTanisi(taniId: any, istisnaiGrup: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_IsSonKirilimTanisi.path, {
                taniId: taniId,
                istisnaiGrup: istisnaiGrup,
            });
        } else {
            return false;
        }
    }

    /**
    *Ağrı durumu eklemede hemşire listesini çeker
    *@param start
    *@param limit
    *@param personelTipi
    *@param query
    */
    getPersonellerByKurumId(start: any, limit: any, personelTipi: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetPersonellerByKurumId.path, {
                start: start,
                limit: limit,
                personelTipi: personelTipi,
                query: query
            });
        } else {
            return false;
        }
    }


    /**
    *Ağrı durumu eklemede hemşire listesini çeker
    *@param start
    *@param limit
    *@param birimId
    *@param tipi
    */
    getPersonellerByKurumIdFE(start: any, limit: any, birimId: any, tipi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetPersonellerByKurumId.path, {
                start: start,
                limit: limit,
                birimId: birimId,
                tipi: tipi,
            });
        } else {
            return false;
        }
    }


    /**
   *Yeni ağrı durumu ekleme işlemi
   *@param agridegerlendirmeId
   *@param vizitHareketId
   *@param personelId
   *@param islemTarihi
   *@param dataIfade
   *@param dataSozsuz
   */
    saveOrUpdateAgriDegerlendirme(
        agridegerlendirmeId: any,
        vizitHareketId: any,
        personelId: any,
        islemTarihi: any,
        dataIfade: any,
        dataSozsuz: any
    ) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateAgriDegerlendirme.path, {
                agridegerlendirmeId: agridegerlendirmeId,
                vizitHareketId: vizitHareketId,
                personelId: personelId,
                islemTarihi: islemTarihi,
                dataIfade: JSON.stringify(dataIfade),
                dataSozsuz: JSON.stringify(dataSozsuz)
            });
        } else {
            return false;
        }
    }

    /**
    *Lab. sonuçlarını getirir.
    *@param data
    */
  

    /**
    *Laboratuar sonuçlar listesinde seçilen iyem ın sonuçlarını getirir.
    *@param labIstekId
    *@param uniteId
    *@param uniteTestId
    */
    getHastaSonucTestler(labIstekId: any, uniteId: any, uniteTestId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHastaSonucTestler.path, {
                labIstekId: labIstekId,
                uniteId: uniteId,
                uniteTestId: uniteTestId,
            });
        } else {
            return false;
        }
    }

    /**
    *Radyoloji sonuçları getirir.
    *@param nodeId
    *@param hastaId
    *@param vizitId
    *@param yalnizcaOnaylanan
    *@param yalnizcaGoruntusuOlan
    *@param start
    *@param limit
    */
    getEhkGridData(nodeId: any, hastaId: any, vizitId: any, yalnizcaOnaylanan: any, yalnizcaGoruntusuOlan: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkGridData.path, {
                nodeId: nodeId,
                hastaId: hastaId,
                vizitId: vizitId,
                yalnizcaOnaylanan: yalnizcaOnaylanan,
                yalnizcaGoruntusuOlan: yalnizcaGoruntusuOlan,
                start: start,
                limit: limit
            });
        } else {
            return false;
        }
    }

    /**
    *pdf oluşturan method
    *@param buttonId
    *@param istek_detay_id
    */
    writeReportToDb(buttonId: any, istek_detay_id: any) {
        if (this.appTipiControl()) {
            if (buttonId == 10851) {
                return this.api.get2(this.serviceList.IC_WriteReportToDb.path, {
                    buttonId: buttonId,
                    patolojiSonucId: istek_detay_id
                });
            } else {
                return this.api.get2(this.serviceList.IC_WriteReportToDb.path, {
                    buttonId: buttonId,
                    istek_detay_id: istek_detay_id
                });
            }

        } else {
            return false;
        }
    }

    /**
   *Lab. İstek ekranındaki hizmet listesini çeker.
   *@param tip
   *@param sikKullan
   *@param vizitHareketId
   *@param hizmetKoduAdi
   */
    loadLabIstekTetkik(tip: any, sikKullan: any, vizitHareketId: any, hizmetKoduAdi: any, chkOrtak: any, chkTaniUyumlu: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadLabIstekTetkik.path, {
                tip: tip,
                sikKullan: sikKullan,
                vizitHareketId: vizitHareketId,
                hizmetKoduAdi: hizmetKoduAdi,
                chkOrtak: chkOrtak,
                chkTaniUyumlu: chkTaniUyumlu
            });
        } else {
            return false;
        }
    }

    /**
    *Lab. istek de Rutin listesini çeker
    *@param vizitHareketId
    *@param ortak
    */
    getRutinHizmetler(vizitHareketId: any, ortak: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetRutinHizmetler.path, {
                vizitHareketId: vizitHareketId,
                ortak: ortak
            });
        } else {
            return false;
        }
    }

    /**
    *Lab. istek de yapılmış istek listesini çeker
    *@param vizitHareketId
    */
    getLabIstekler(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetLabIstekler.path, {
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }

    /**
    *İstek listeye eklenirken uyarı notu olup olmadığı kontrol edilir.
    *@param hizmetId
    */
    getUyariNotu(hizmetId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetUyariNotu.path, {
                hizmetId: hizmetId
            });
        } else {
            return false;
        }
    }

    /**
   *İstek listeye eklenirken hizmet kurum paramlarını çeker.
   *@param hizmetIds
   */
    getHizmetKurumParametreler(hizmetIds: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHizmetKurumParametreler.path, {
                hizmetIds: hizmetIds
            });
        } else {
            return false;
        }
    }

    /**
    *İstek listeye eklenirken çapraz tanım kontrol edilir.
    *@param vizitId
    *@param hizmetIds
    */
    getCaprazTanim(vizitId: any, hizmetIds: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetCaprazTanim.path, {
                vizitId: vizitId,
                hizmetIds: hizmetIds
            });
        } else {
            return false;
        }
    }

    /**
   *İstek listeye eklenirken önceki istekler kontrol edilir.
   *@param vizitHareketId
   *@param istekTarihi
   */
    checkOncekiIstekler(vizitHareketId: any, istekTarihi: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_CheckOncekiIstekler.path, {
                vizitHareketId: vizitHareketId,
                istekTarihi: istekTarihi
            });
        } else {
            return false;
        }
    }

    /**
    *İstek listeye eklenirken birlikte istenilen istekleri ekleniyor.
    *@param vizitHareketId
    *@param hizmetler
    */
    getBirlikteIslenenTumHizmetler(vizitHareketId: any, hizmetler: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetBirlikteIslenenTumHizmetler.path, {
                vizitHareketId: vizitHareketId,
                hizmetler: hizmetler
            });
        } else {
            return false;
        }
    }

    /**
   *İstek listeye eklenirken istek hizmetleri.
   *@param birimId
   *@param hizmetKodu
   */
    getIstekHizmetler(birimId: any, hizmetKodu: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetIstekHizmetler.path, {
                birimId: birimId,
                hizmetKodu: hizmetKodu
            });
        } else {
            return false;
        }
    }

    /**
    *İstek listeye eklenirken hizmet kısıtlaması olup olmadığını kontrol eder.
    *@param hizmetId
    *@param selectedHizmetler
    *@param birimId
    */
    getTetkikKisitlarByHizmetId(hizmetId: any, selectedHizmetler: any, birimId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetTetkikKisitlarByHizmetId.path, {
                hizmetId: hizmetId,
                selectedHizmetler: selectedHizmetler,
                birimId: birimId
            });
        } else {
            return false;
        }
    }

    /**
   *İstek listeye eklenirken daha önce istek olup olmadığını kontrol eder.
   *@param hastaId
   *@param hizmetId
   */
    getDahaOncekiIstekler(hastaId: any, hizmetId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetDahaOncekiIstekler.path, {
                hastaId: hastaId,
                hizmetId: hizmetId
            });
        } else {
            return false;
        }
    }

    /**
   *SUT kural ihlallerini check eder.
   *@param data
   *@param vizitHareketId
   *@param basvuruTakipId
   */
    checkSutKuralIhlalleriLab(data: any, vizitHareketId: any, basvuruTakipId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_CheckSutKuralIhlalleriLab.path, {
                data: JSON.stringify(data),
                vizitHareketId: vizitHareketId,
                basvuruTakipId: basvuruTakipId
            });
        } else {
            return false;
        }
    }

    /**
    *İstekleri check eder.
    *@param data
    *@param hastaId
    */
    checkIstekler(data: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_CheckIstekler.path, {
                data: JSON.stringify(data),
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
   *Lab isteği kayıt işlemi
   *@param data
   *@param hizmetKodlari
    *@param vizitHareketId
   */
    saveOrUpdateLabIstekler(data: any, hizmetKodlari: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateLabIstekler.path, {
                data: JSON.stringify(data),
                hizmetKodlari: hizmetKodlari,
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }

    /**
    *Stoktaki kan ürünlerini getirir
    *@param birimId
    *@param hizmetKodlari
     *@param vizitHareketId
    */
    getStoktakiKanUrunleri(params: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetStoktakiKanUrunleri.path, params);
        } else {
            return false;
        }
    }

    /**
    *Kan tetkik listesini getirir
    *@param vizitHareketId
    *@param tip
    *@param birimEslesmeTip
    *@param start
    *@param limit
    */
    loadKanTetkikList(vizitHareketId: any, tip: any, birimEslesmeTip: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadLabIstekTetkik.path, {
                vizitHareketId: vizitHareketId,
                tip: tip,
                birimEslesmeTip: birimEslesmeTip,
                start: start,
                limit: limit,
            });
        } else {
            return false;
        }
    }

    /**
   *Kan merkezi listesini çeker.
   *@param klinikTipi
   *@param dahilHaric
   *@param query
   */
    loadComboBirimlerByTipi(klinikTipi: any, dahilHaric: any, query: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadComboBirimlerByTipi.path, {
                klinikTipi: klinikTipi,
                dahilHaric: dahilHaric,
                query: query
            });
        } else {
            return false;
        }
    }

    /**
    *Kan istek kayıt işlemi
    *@param data1
    *@param data2
    *@param data3
    *@param data4
    *@param vizitHareketId
    *@param istekDetayId
    */
    saveOrUpdateKanIstekFormu(data1: any, data2: any, data3: any, data4: any, vizitHareketId: any, istekDetayId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateKanIstekFormu.path, {
                data1: JSON.stringify(data1),
                data2: JSON.stringify(data2),
                data3: JSON.stringify(data3),
                data4: JSON.stringify(data4),
                vizitHareketId: vizitHareketId,
                istekDetayId: istekDetayId
            });
        } else {
            return false;
        }
    }

    /**
    *Lab istek silme işlemi.
    *@param vizitHareketId
    *@param silmeNedeni
    *@param istekler
    */
    removeIstekler(vizitHareketId: any, silmeNedeni: any, istekler: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_RemoveIstekler.path, {
                vizitHareketId: vizitHareketId,
                silmeNedeni: silmeNedeni,
                istekler: istekler
            });
        } else {
            return false;
        }
    }

    /**
    *İstek ekle de hizmet türünü kontrol eder.
    *@param hizmetId
    */
    loadHizmetler(hizmetId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadHizmetler.path, {
                hizmetId: hizmetId,
            });
        } else {
            return false;
        }
    }

    /**
    *Triyaj bilgisi update işlemi.
    *@param triyaj
    *@param triyajDurumu
    *@param vizitAcilId
    *@param vizitId
    *@param asistanDoktor
    *@param vizitHareketId
    *@param basvuruTakipId
    */
    saveOrUpdateTriyaj(triyaj: any, triyajDurumu: any, vizitAcilId: any, vizitId: any, asistanDoktor: any, vizitHareketId: any, basvuruTakipId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateTriyaj.path, {
                triyaj: triyaj,
                triyajDurumu: triyajDurumu,
                vizitAcilId: vizitAcilId,
                vizitId: vizitId,
                asistanDoktor: asistanDoktor,
                vizitHareketId: vizitHareketId,
                basvuruTakipId: basvuruTakipId
            });
        } else {
            return false;
        }
    }

    /**
    *@param malzemeId
    */
    getHizmetMalzemeler(malzemeId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHizmetMalzemeler.path, {
                malzemeId: malzemeId
            });
        } else {
            return false;
        }
    }


    /**
    *@param malzemeId
    */
    getPersonelIlacBransKisitlama(malzemeId: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_GetPersonelIlacBransKisitlama.path, {
                malzemeId: malzemeId
            });
        } else {
            return false;
        }
    }

    /**
    *@param muayeneBaslangicGecNedeni
    *@param vizitHareketId
    *@param hataMesaji
    */
    saveMuayeneGecBaslamaNedeni(muayeneBaslangicGecNedeni: any, vizitHareketId: any, hataMesaji: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveMuayeneGecBaslamaNedeni.path, {
                muayeneBaslangicGecNedeni: muayeneBaslangicGecNedeni,
                vizitHareketId: vizitHareketId,
                hataMesaji: hataMesaji

            });
        } else {
            return false;
        }
    }

    /**
    *@param data
    */
    loadMeslekler(data: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_LoadMeslekler.path, {
                start: data.start,
                limit: data.limit,
                seviye: data.seviye,
                query: data.query

            });
        } else {
            return false;
        }
    }

    /**
    *@param vizitHareketId
    *@param hastaTaniId
    */
    getKayitAdresBilgileri(vizitHareketId: any, hastaTaniId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetKayitAdresBilgileri.path, {
                vizitHareketId: vizitHareketId,
                hastaTaniId: hastaTaniId
            });
        } else {
            return false;
        }
    }

    /**
   *@param meslekiMaruziyetId
   *@param vizitHareketId
   *@param hastaTaniId
   *@param data
   */
    saveOrUpdateMeslekiMaruziyet(meslekiMaruziyetId: any, vizitHareketId: any, hastaTaniId: any, data: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateMeslekiMaruziyet.path, {
                meslekiMaruziyetId: meslekiMaruziyetId,
                vizitHareketId: vizitHareketId,
                hastaTaniId: hastaTaniId,
                data: JSON.stringify(data),
            });
        } else {
            return false;
        }
    }

    /**
     *Bildirim zorunlu bulaşıcı hastalıklar ekranında genel bilgileri getirir.
    *@param vizitHareketId
    */
    getBildirimiZorunluHastalikStatic(vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetBildirimiZorunluHastalikStatic.path, {
                vizitHareketId: vizitHareketId,
            });
        } else {
            return false;
        }
    }

    /**
     *Bildirim zorunlu hastalıklar ekranında önceden kayıt edilen listeyi getirir.
    *@param vizitHareketId
    *@param start
    *@param limit
    */
    getBildirimiZorunluHastalik(vizitHareketId: any, start: any, limit: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetBildirimiZorunluHastalik.path, {
                vizitHareketId: vizitHareketId,
                start: start,
                limit: limit
            });
        } else {
            return false;
        }
    }

    /**
   *@param data
   *@param taniTipi
   *@param hastaTaniId
   *@param partnerGrid
    *@param gridSeyahat
   */
    saveOrUpdateBildirimiZorunluHastalik(data: any, taniTipi: any, hastaTaniId: any, partnerGrid: any, gridSeyahat: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateBildirimiZorunluHastalik.path, {
                data: JSON.stringify(data),
                taniTipi: taniTipi,
                hastaTaniId: hastaTaniId,
                partnerGrid: JSON.stringify(partnerGrid),
                gridSeyahat: JSON.stringify(gridSeyahat)
            });
        } else {
            return false;
        }
    }

    /**
   *@param hbzhId
   */
    removeBildirimiZorunluHastalik(hbzhId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveBildirimiZorunluHastalik.path, {
                hbzhId: hbzhId,
            });
        } else {
            return false;
        }
    }

    /**
    *@param malzemeId
    *@param vizitId
    *@param vizitHareketId
    *@param hastaId
    */
    getMalzemelerSikkullanilanYalinByMalzemeId(malzemeId: any, vizitId: any, vizitHareketId: any, hastaId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetMalzemelerSikkullanilanYalinByMalzemeId.path, {
                malzemeId: malzemeId,
                vizitId: vizitId,
                vizitHareketId: vizitHareketId,
                hastaId: hastaId
            });
        } else {
            return false;
        }
    }

    /**
  *@param doktorId
  *@param hizmetGuncelle
  *@param vizitHareketId
  */
    hastaDoktorDegistir(doktorId: any, hizmetGuncelle: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_HastaDoktorDegistir.path, {
                doktorId: doktorId,
                hizmetGuncelle: hizmetGuncelle,
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }

    /**
  *@param doktorId
  *@param vizitHareketId
  */
    asistanDoktorSec(doktorId: any, vizitHareketId: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_AsistanDoktorSec.path, {
                doktorId: doktorId,
                vizitHareketId: vizitHareketId
            });
        } else {
            return false;
        }
    }


    /**
    *@param vizitHareketId
    *@param taburcuIptalNedeni
    */
    iptalCikisDurumuPoliklinik(vizitHareketId: any, taburcuIptalNedeni: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_IptalCikisDurumuPoliklinik.path, {
                vizitHareketId: vizitHareketId,
                taburcuIptalNedeni: taburcuIptalNedeni
            });
        } else {
            return false;
        }
    }

    /*
   * EHK Vizit bilgileri listesini getirir
   */
    getEhkVizitler(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkVizitler.path, param);
        } else {
            return false;
        }

    }

    /*
   * EHK Vizit detay bilgileri listesini getirir
   */
    getEhkVisitTakip(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkVisitTakip.path, param);
        } else {
            return false;
        }

    }


    /*
  * EHK Vizit bilgileri listesini getirir
  */
    getEhkMalzemeTakip(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkMalzemeTakip.path, param);
        } else {
            return false;
        }

    }

    /*
   * EHK tanı bilgileri listesini getirir
   */
    getEhkTaniTakip(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkTaniTakip.path, param);
        } else {
            return false;
        }

    }


    /*
   * EHK hizmet bilgileri listesini getirir
   */
    getEhkHizmetTakip(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEhkHizmetTakip.path, param);
        } else {
            return false;
        }

    }


    /*
   * Hemşire bakım işlemlerinde ağız değerlendime listesini getirir
   */
    getAgizDegerlendirmeDetay(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetAgizDegerlendirmeDetay.path, param);
        } else {
            return false;
        }

    }

    /*
  * Hemşire bakım işlemlerinde ağız değerlendime kayıt işlemi
  */
    saveOrUpdateAgizDegerlendimeDetay(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateAgizDegerlendimeDetay.path, param);
        } else {
            return false;
        }

    }

    /*
   * Hemşire ameliyat hazırlıklar listesini çeker
   */
    getHemsireAmeliyatHazirliklar(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHemsireAmeliyatHazirliklar.path, param);
        } else {
            return false;
        }

    }

    /*
   * Hemşire ameliyat hazırlık faaliyetler listesini çeker
   */
    getHemsireAmeliyatHazirlikDetaylar(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetHemsireAmeliyatHazirlikDetaylar.path, param);
        } else {
            return false;
        }

    }

    /*
   * Hemşire ameliyat hazırlık kayıt formu
   */
    saveOrUpdateHemsireAmeliyatHazirliklar(param: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateHemsireAmeliyatHazirliklar.path, param);
        } else {
            return false;
        }

    }

    /*
  * Hemşire ameliyat hazırlık faaliyet lookup
  */
    getLookUpDetayHemsireFaliyetDet(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetLookUpDetayHemsireFaliyetDet.path, param);
        } else {
            return false;
        }

    }

    /*
   * Hemşire ameliyat hazırlık faaliyet ekleme işlemi
   */
    saveOrUpdateHemsireAmeliyatHazirlikDetaylar(param: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateHemsireAmeliyatHazirlikDetaylar.path, param);
        } else {
            return false;
        }

    }

    /*
   * Kaydedilmiş eğitim listesini çeker
   */
    getEgitimKonusu(param: any) {
        if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEgitimKonusu.path, param);
        } else {
            return false;
        }

    }

    /*
   * Yeni eğitim kayıt işlemi
   */
  saveEgitimKonusu(param: any) {
        if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveEgitimKonusu.path, param);
        } else {
            return false;
        }

    }

     /*
   * Eğitim silme işlemi
   */
  removeEgitimIhtiyacPlan(param: any) {
    if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_RemoveEgitimIhtiyacPlan.path, param);
        } else {
            return false;
        }

    }

    /*
   * Eğitim sıra numarasımı alma işlemi
   */
  getEgitimKonusuSiraNo(param: any) {
    if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetEgitimKonusuSiraNo.path, param);
        } else {
            return false;
        }

    }

    /*
   * Eğitim sıra numarasımı değişme işlemi
   */
  saveOrUpdateEgitimKonusuSiraTanim(param: any) {
    if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_SaveOrUpdateEgitimKonusuSiraTanim.path, param);
        } else {
            return false;
        }

    }

    /*
   * Hasta taburcu ve eğitim listesini getirir
   */
    getVizitTaburcuEgitimler(param: any) {
    if (this.appTipiControl()) {
            return this.api.get2(this.serviceList.IC_GetVizitTaburcuEgitimler.path, param);
        } else {
            return false;
        }

    }

     /*
   * Hasta taburcu ve eğitim ekleme işlemi
   */
  saveOrUpdateVizitTaburcuEgitimler(param: any) {
    if (this.appTipiControl()) {
            return this.api.postMethod(this.serviceList.IC_SaveOrUpdateVizitTaburcuEgitimler.path, param);
        } else {
            return false;
        }

    }

    //Bebek persentil geçmişini getirir
    getBebekPersentilGecmisi(hastaId: any) {
        if (this.appTipiControl()) {
                return this.api.get2(this.serviceList.IC_BebekPersentil.path.replace('{hasta_id}', hastaId), {});
            } else {
                return false;
            }
    
        }
    
      

    //yeni persentil kaydı oluşturur
    // saveBebekPersentil(data: any) {
    //     if (this.appTipiControl()) {
    //         return this.api.postMethod(this.serviceList.IC_SaveBebekPersentil.path, {
    //             data: JSON.stringify(data),

    //         });
    //     } else {
    //         return false;
    //     }
    // }

    
    //bebek persentil kaydını günceller
    // updateBebekPersentil(id: any, data: any) {
    //     if (this.appTipiControl()) {
    //         return this.api.get2(this.serviceList.IC_UpdateBebekPersentil.path.replace('{id}', id), {
    //             data: JSON.stringify(data),
    //             id:id
    //         });
    //     } else {
    //         return false;
    //     }
    // }

    // //persentil kaydını siler
    // deleteBebekPersentil(id: any) {
    //     if (this.appTipiControl()) {
    //         return this.api.get2(this.serviceList.IC_DeleteBebekPersentil.path.replace('{id}', id), {
    //             id:id
    //         });
    //     } else {
    //         return false;
    //     }
    // }



}
