export interface IEpikriz{
    tani?:string;
    sikayet?:string;
    triajKodu?:string;
    saat?:string;
    tansiyon?:string;
    nabiz?:string;
    ates?:string;
    spo2?:string;
    agri?:string;
    kanSekeri?:string;
    agriSkalasi?:string;
    alerji?:Boolean;
    bileklikRengi?:string;
    gksMotor?:string;
    gksVerbal?:string;
    gksGozAcma?:string;
    onTani?:string;
    hikaye?:string;
    ozGecmis?:string;
    soyGecmis?:string;
    fizikMuayene?:string;
    konsultasyon?:string;
    istenilenTetkikler?:string;
    kvs?:string;
    ss?:string;
    sss?:string;
    gis?:string;
    uragenitalSistem?:string;
    //hekimTedaviPlani?:Array<IHekimTedaviPlanı>;
    hemsireTedaviPlani?:Array<IHemsireTedaviPlanı>;
    hastaSaglikBilgileri?:Array<IHastaSaglikBilgileri>;
    genelDurum?: string;
}

/*
export interface IHekimTedaviPlanı{
    ilacDozVerilisSuresi?:string;
    saat?:string;
    doktorAdSoyad?:string;
}
*/

export interface IHemsireTedaviPlanı{
    ilacinAdi?:string;
    dozu?:string;
    uygulamaYolu?:string;
    uygulamaBolumu?:string;
    tarihSaat?:string;
    stopTarihSaat?:string;
    personelAdiSoyadi?:string;
    durum?: any;
}

export interface IHastaSaglikBilgileri{
    tarihSaat?:string;
    ta?:string;
    ates?:string;
    nabiz?:string;
    solunumSayi?:string;
    solunumSPO2?:string;
    agri?:string;
    ks?:string;
    hemsireAdiSoyadi?:string
}