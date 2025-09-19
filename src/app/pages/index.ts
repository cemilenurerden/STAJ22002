import { IAccountLogin } from "../models/accountLogin";
import { IKurum } from "../models/kurum";
import { IBirim } from "../models/birim.model";
import { IHasta } from "../models/hasta.model";
import { ITedavi } from "../models/tedavi";
import { IMalzeme } from "../models/malzeme";
import { ILookUp } from "../models/lookUp.model";
import { IPersonel } from "../models/personel.model";
import { IMenu } from "../models/menu.model";
import { IBebekPersentil } from '../models/bebek-persentil.model';



export const appName = "ANKAPLUS"; //ankaplus için bunlar açılacak
export const packageName = "com.akgun.ankaplus"; //ankaplus için bunlar açılacak

//export const appName = "AKGUNACIL"; //akgün-acil için bunlar açılacak
//export const packageName = "com.akgun.acil"; //akgün-acil için bunlar açılacak

export const appVersionANKAPLUS = "3.1.0"; // her durumda açık kalmalı
export const appVersionAcil = "1.0.4"; // her durumda açık kalmalı

export let appVersionAndroid: any[] = [""];
export let yetkiGrups: any[] = [];
export let appId: any[] = [-1];

export const FirstRunPage = '/LoginPage';

export const MainPage = "/HomePage";

export const HomeFormPage = "/HomeFormPage";

export let isAndroid: boolean[] = [false];
export let isIos: boolean[] = [false];
export let isBrowser: boolean[] = [false];
export let isAndroidWebView: boolean[] = [false];
export let isIosWebView: boolean[] = [false];
export let erisimLog: any[] =
    [{
        corX: "",
        corY: "",
        hastaId: 0,
        //id: 1101
        ip: "0:0:0:0:0:0:0:2",
        isletimSistemi: "",
        kullaniciId: 0,
        mac: "-",
        marka: "-",
        merkezId: 0,
        model: "-",
        oturumBilgi: "-",
        oturumDurumu: 0,
        sehir: "-",
        tarih: "",
        uid: "-",
        ulke: "Tr",
        uygulamaAdi: appName
    }];

export let settingPers: any[0] = [{
    barcodeIsCam: true
}];


//UYGULAMA AYARLARINI TUTAR
export let settings = { 
    KurumAdi: '-',//-
    App_Url: 'http://ivital.akgun.com.tr/ankaplus/#/login',// 'http://10.25.12.33:8101'(erzurum), 'http://10.6.40.82:8100/#/login',//'http://ivital.akgun.com.tr/ankaplus/#/login','http://10.32.13.43:8101/ankaplus/#/login', 'http://localhost:8484/#/login'
    Ser_Url: "http://ivital.akgun.com.tr/akgun-mobile",//"../akgun-mobile",//'http://10.6.40.34:8686',"http://10.32.13.43:8101/akgun-mobile", "http://localhost:8484"
    HBYS_URL: '-',//- 
    CAS_URL: '-',//-
    KURUM_KODU: "",
    KURUM_ID: "",
    DIL: 'tr',
    SESLI_UYARI: true,
    OTOMATIK_HASTA_CAGIR: false,//Otomatik Hasta Çağır,
    OturumAcikKalsin: true,
    ManuelOrder: true,
    WEB_URL: ""
};

/**
 * Hasta filteleObj
 */
export let HastaFilterObj: any[] = [];




// The initial root pages for our tabs (remove if not using tabs)
export const Tab1Root = 'ListMasterPage';
export const Tab2Root = 'SearchPage';
export const Tab3Root = 'SettingsPage';

/**
 * sol Menu aktiflik
 */
export let hastaListAktif: number[] = [];

/**
 * sol page
 */
export let secilenModulMenuObj: IMenu[] = [];


/**
 * Kurum Listesini içerisinde tutar
 */
export let Kurumlar: IKurum[] = [];


/**
 * Birim Listesini içerisinde
 */
export let Birimler: IBirim[] = [];

/**
 *Seçilen Birimi içerisinde Tutar
 */
export let SecilenBirim: IBirim[] = [];

/**
 * Hasta Listesini içersinde tutar
 */
export let Hastalar: IHasta[] = [];

/**
 * Hasta Listesini içersinde tutar
 */
export let Personeller: IPersonel[] = [];

/**
 *Seçilen Hastayı içerisinde Tutar
 */
export let SecilenHasta: IHasta[] = [];
/**
 * Seçilen hastanın bebek persentil verilerini tutar
 */
export let SecilenBebekPersentil: IBebekPersentil[] = [];


/**
 *Order ilaç listesini içerisinde tutar
 */
export let MalzemeList: IMalzeme[] = [];

/**
 *Order Tedavi Planlarını içerisinde Tutar
 */
export let TedaviPlanlari: ITedavi[] = [];

/**
 *LookUp bilgilerini içerisinde Tutar
 */
export let LookUp: ILookUp[] = [];

/**
 *Ana sayfadaki genel durum lookUp bilgilerini içerisinde Tutar
 */
export let GenelGorunumLookupList: ILookUp[] = [];

/**
 *Ana sayfadaki solumum sistemleri lookUp bilgilerini içerisinde Tutar
 */
export let SolunumSistemiLookupList: ILookUp[] = [];

/**
 *Ana sayfadaki k.v.s lookUp bilgilerini içerisinde Tutar
 */
export let KvsLookupList: ILookUp[] = [];

/**
 *Ana sayfadaki gis lookUp bilgilerini içerisinde Tutar
 */
export let GisLookupList: ILookUp[] = [];



//#region hbys de tanımlı parametreleri almak için

/**
 * Kimlik doğrulama işlemleri için
 * HIMSS_PARAMETRELERI,URUN_DOGRULA_KIMLIK
 */
export let UrunKimlikDogrulama: boolean[] = [];


/**
 * Geçen veya erken tedavi sorulması için
 * ECZANE_PARAMETRELERI,ERKEN_GEC_TEDAVI_UYARISI
 */
export let ErkenGecTedaviUyarisi: boolean[] = [];

/**
 * Geçen veya erken tedavi için uyarı için tanımlı süre
 * ECZANE_PARAMETRELERI,ERKEN_GEC_TEDAVI_UYARI_SURE
 */
export let ErkenGecTedaviUyariSure: number[] = [];



//#endregion hbys de tanımlı parametreleri almak için
export let TedaviUygulamaList: any[] = [];
export let SecilenBarkodType: string[] = [];
export let TedaviDepo: string[] = ["Ana Depo"];
export let DepoText: string[] = ["Ana Depo"];
export let OnayTc1: string[] = [];
export let OrderLabEtkilesimArr: any[0] = [];
export let OrderLabFarmakolojiArr: any[0] = [];
export let OrderLabEtkilesimOnay: boolean[] = [false];
export let OrderLabFarmakolojikOnay: boolean[] = [false];
export let IlacKullanimSekli: any[0] = [];

export const kullaniciYetki: any[] = [
    {
        aciklama: "HASTA_AGRI",
        transAck: "Ağrı",
        aktifMi: true,
        gizliMi: false,
        icon: null,
        iconContentType: null,
        iconPath: "icon/agri.fw_.png",
        id: 2,
        ozelKodu: "HASTA_AGRI",
        programYolu: "AchePage",
        tipi: 0,
    },
    {
        aciklama: "HASTA_BRADEN",
        transAck: "Braden",
        aktifMi: true,
        gizliMi: false,
        guncelemeTarh: null,
        guncelleyenId: null,
        icon: null,
        iconContentType: null,
        iconPath: "icon/braden.png",
        id: 3,
        olusturanId: null,
        olusturmaTarh: null,
        ozelKodu: "HASTA_BRADEN",
        programYolu: "BradenPage",
        tipi: 0
    },
    {
        aciklama: "HASTA_GLASGOW",
        aktifMi: true,
        transAck: "Glagow",
        gizliMi: false,
        guncelemeTarh: null,
        guncelleyenId: null,
        icon: null,
        iconContentType: null,
        iconPath: "icon/dna.png",
        id: 4,
        olusturanId: null,
        olusturmaTarh: null,
        ozelKodu: "HASTA_GLASGOW",
        programYolu: "GlasgowPage",
        tipi: 0,
    }
]

/**
 * Uygulama içerisindeki Dinamik Renk Tanımlarını İçerir.
 */
export let genelStyle: any = {
    //GENEL RENK START
    //ANA_RENK: 'rgb(6, 136, 153)',
    ANA_RENK: '#205072',
    ALT_RENK: 'rgb(25, 81, 88)',
    OZEL_RENK: 'rgb(6, 164, 204)',
    ZEMIN_LINEAR1: 'linear-gradient(rgb(6, 136, 153), rgb(255, 255, 255))',//Login Ekranı arka plan
    MENU_BUTTON: '#FF8611',
    /*ANA_ZEMIN_RENK1: 'rgb(255, 255, 255)',
    ANA_ZEMIN_RENK2: ' rgb(198, 209, 211)',*/
    ANA_ZEMIN_RENK1: '#E8E8E7',
    ANA_ZEMIN_RENK2: '#E8E8E7',
    MENU_ZEMIN_RENK: 'rgb(184, 185, 189)',
    YAZI_RENGI: '#ffffff',
    //GENEL RENK END

    //-----DASHBOARRD START
    LOGO_RENK: 'rgb(95, 178, 247)',
    TOOLBAR_UST_RENK: '#222',
    TOOLBAR_YAN_RENK: 'Black',
    TOOLBAR_ALT_RENK: '#222',
    ZEMIN_RENK1: 'rgb(116, 115, 115)',
    ZEMIN_RENK2: 'rgb(74, 75, 75)',
    LISTE_UST_BASLIK_RENK: 'rgb(33, 33, 33)',
    LISTE_UST_BOSYATAK_RENK: 'rgb(66, 66, 66)',
    DOLU_YATAK_RENK: 'Black',
    BOS_YATAK_RENK: 'gray',
    LISTE_YAZI_RENK: 'White',
    BIRIM_SEC_RENK: "gray",
    MENU2_RENK: "#3382b7",
    MENU2_RENK_2: "#9ED3F6",
    MENU2_RENK_3: "#FF8611",
    MENU2_RENK_4: "#FFB200",
    //MENU2_YAZI_RENK: "#434354",
    MENU2_YAZI_RENK: "#ffffff",
    MENU2_LOGO_RENK: "#ffffff",
    MENU2_ICON_GIZLE: false,
    TOOLBAR_UST_GIZLE: false,
    TOOLBAR_YAN_GIZLE: false,
    TOOLBAR_ALT_GIZLE: false,
    HASTA_KAYAN_YAZI_GIZLE: false,
    ALARM_KAYAN_YAZI_GIZLE: false,

    KOYU_YESIL: "#2CB1B0",
    YESIL: "#7BE495",
    KIRMIZI: "#f6505b"
    /*GRI:"#808F9F",
    SARI:"#FFCF5C",
    KIRMIZI:"#F75010",
    MOR:"#4A5890",
    HARDAL:"#FFBE88"*/,

    //DASHBOARD END

};

//Oturum Açan Kullanıcı Bilgilerini Tutar
export const account: { username: string, password: string, desc: string, tgt: string, cookie: string, userData: IAccountLogin, userType: string, personelDocID: string, userID: number, personel: any[], smsAktifMi: boolean } = {
    userID: -1,
    username: '',
    password: '',
    userType: '',//
    tgt: '',
    cookie: '',
    personelDocID: '',
    desc: '',
    userData: {},
    personel: [],
    smsAktifMi: false

};



