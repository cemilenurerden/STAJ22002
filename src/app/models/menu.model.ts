export interface IMenu {
    id?: number;
    menuId?:number;
    tipi?: number; // Tip uygulama içinede hangi menüde görüntelebileceğini gösterir.
    aciklama?: string; // eklene yetkinin açıklması
    ozelKodu?: string; // Ceviri için ve yetkiye anlam veren key
    aktifMi?: any; // yetki aktif olup olmadığı
    iconPath?: string; // icon kullanılacaksa icon yolu verilir
    programYolu?: string; // yetkinin uygulama içinde açılacağı class name
    moduleKey?:string; // moduller için kısa key verilir
    moduleKeySmall?:string; // moduller için kısa key verilir
    pageType?:string; // yetkinin sayfa içince veya dialog olarak açılması nı sağlar
    cinsiyetDurum?:string;// erkek ve kadaınlara özel formlar için hasta cinsiyetine göre
    backgroundColor?: any; //yetki görüntülendiğinde alacağı renk
    favorite?: boolean; //tabbar daki dimamik menüde yer alıp almadığını gösterir
    yogunBakim?:boolean; // sadece yoğun bakım birimlerinde görüntülenebilir
    uygulama?:any //secili uygulama objesi
    altMenu?:number //alt menu numarası
    klinik?:any //Klinik
    brans?:any //Klinik

}