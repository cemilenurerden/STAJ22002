import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, ToastController, AlertController, LoadingController, Platform, NavParams, ModalController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { C_Utils } from 'src/app/providers/utils/utils';

@Component({
  selector: 'app-modal-radio',
  templateUrl: './modal-radio.page.html',
  styleUrls: ['./modal-radio.page.scss'],
  standalone: false
})
export class ModalRadioPage implements OnInit {
  pageTitle: any = '';
  items: any[] = [];
  itemsTmp: any[] = [];
  selectVal: any = null;

  valField: string = 'val';
  textField: string = 'desc';

  butceYili: any = "";
  butceTipi: any = "";
  sayfa: any = 0;
  butceTipiList: any = [];
  @ViewChild('input') input: any;

  constructor(
    public navCtrl: NavController,
    public toastCtrl: ToastController,
    private alertCtrl: AlertController,
    public loadingCtrl: LoadingController,
    public platform: Platform,
    public translate: TranslateService,
    public navParams: NavParams,
    public modalCtrl: ModalController,
    public c_utils: C_Utils
  ) { 
     this.pageTitle = this.navParams.get('pageTitle');
    let data: any[] = this.navParams.get('data');
    if (this.navParams.get('butceTipiList'))
      this.butceTipiList = this.navParams.get('butceTipiList');

    this.sayfa = this.navParams.get('sayfa');
    this.textField = this.navParams.get('textField');
    this.valField = this.navParams.get('valField');

    this.selectVal = this.navParams.get('selectVal');
    if (this.selectVal == undefined) {
      this.selectVal = null;
    }


    if (data != undefined) {
      data.forEach(element => {
        this.items.push(element);
        this.itemsTmp.push(element);
      });
      this.itemsTmp = this.itemsTmp.sort(this.c_utils.sortByProperty(this.textField));
    }

  }

    radioGroupChange(event: any) {
    this.selectVal = event.detail.value;
  }
  // Bir görünüme girmeden önce tetiklenir,
  // görünüme erişilip erişilemeyeceğini kontrol etmenizi sağlar
  // ( doğru veya yanlış döndürülür ).
  ionViewCanEnter() {//1

  }

  // Yalnızca bir görünüm bellekte depolandığında tetiklenir .
  // Bu olay, zaten önbelleğe alınmış bir görünüme girildiğinde tetiklenmez.
  // İnit ile ilgili görevler için güzel bir yer.
  ngOnInit() {//2

  }


  // Bir sayfaya girildiğinde , aktif sayfa haline gelmeden tetiklenir .
  // Görünüme her girdiğinizde yapmak istediğiniz görevler için kullanın,
  // (olay dinleyicilerini ayarlama, tablo güncelleme vb.).
  ionViewWillEnter() {//3
    //this.inputFocus();
  }

  // Bir sayfaya girilirken aktif sayfa haline geldikten sonra tetiklenir .
  // Bir öncekine oldukça benzer.
  ionViewDidEnter() {//4
    this.inputFocus();
  }



  // Bir görünümden ayrılmadan önce ateşlenir,
  // görünümün bırakılıp bırakılamayacağını kontrol etmenizi sağlar.
  ionViewCanLeave() {//-1

  }


  // Bir sayfadan ayrıldığınızda , etkin sayfa olmayı bırakmadan önce tetiklenir .
  // Sayfadan her ayrıldığınızda çalıştırmanız gereken şeyler için kullanın
  // (olay dinleyicilerini devre dışı bırakın, vb.).
  ionViewWillLeave() {//-2

  }

  // Bir sayfadan ayrıldığınızda etkin sayfa olmayı bıraktıktan sonra tetiklenir .
  // Bir öncekine benzer.
  ionViewDidLeave() {//-3

  }

  // Bir görünüm tamamen kaldırılacağı zaman tetiklenir
  // (önbelleğe alınmamış bir görünümden ayrıldıktan sonra).
  ionViewWillUnload() {//-4

  }



  filterItems(ev: any) {

    let searchTxt = ev.target.value;
    let searchTxt2 = ev.target.value;
    let searchTxt3 = ev.target.value;
    let searchTxt4 = ev.target.value;
    if (searchTxt == undefined || searchTxt == null)
      searchTxt = "";


    for (var i = 0; i < searchTxt.length; i++) {

      if (searchTxt.charAt(i) == "i") {


        var newstr = searchTxt.replace("i", "İ")
        var newstr2 = searchTxt2.replace("i", "I")
        // var newstr = searchTxt.replace("i", "İ");
        searchTxt = newstr;
        searchTxt2 = newstr2;
      }


      if (searchTxt.charAt(i) == "İ") {

        var newstr3 = searchTxt3.replace("İ", "i")
        var newstr4 = searchTxt4.replace("İ", "I")
        // var newstr = searchTxt.replace("i", "İ");
        searchTxt3 = newstr3;
        searchTxt4 = newstr4;
        //  console.log("searchTxt3 " + searchTxt3 + " searchTxt4 " + searchTxt4);

      }
    }


    // if (searchTxt.search("i") != -1) {
    //   var newstr = searchTxt.replace("i", "İ")
    //   var newstr2 = searchTxt.replace("i", "I")
    //   // var newstr = searchTxt.replace("i", "İ");
    //   searchTxt = newstr;
    //   searchTxt2 = newstr2;
    // }


    // if (searchTxt.search("i") != -1) {
    //   var newstr = searchTxt.replace("i", "İ")
    //   var newstr2 = searchTxt.replace("i", "I")
    //   // var newstr = searchTxt.replace("i", "İ");
    //   searchTxt = newstr;
    //   searchTxt2 = newstr2;
    // }



    // if (searchTxt.search("i") != -1) {

    //   var newstr = searchTxt.replace("i", "I");
    //   searchTxt = newstr;
    // }



    // try {
    //   searchTxt = ev.target.value
    //     .replace("İ", "I").replace("ı", "i")
    //     .replace("ö", "o").replace("Ö", "O")
    //     .replace("ş", "s").replace("Ş", "S")
    //     .replace("ç", "c").replace("Ç", "C")
    //     .replace("ü", "u").replace("Ü", "U")
    //     .replace("ğ", "g").replace("Ğ", "g");
    // } catch (error) {
    //   searchTxt = '';
    // }


    this.itemsTmp = this.items.filter((location2) => {
      return ((location2[this.textField]).toLowerCase().indexOf(searchTxt.toLowerCase()) > -1 || (location2[this.textField]).toLowerCase().indexOf(searchTxt2.toLowerCase()) > -1
        || (location2[this.textField]).toLowerCase().indexOf(searchTxt3.toLowerCase()) > -1 || (location2[this.textField]).toLowerCase().indexOf(searchTxt4.toLowerCase()) > -1);
    }).sort(this.c_utils.sortByProperty(this.textField));

  }



  /**Eski versiyon
  findSelect(searchVal?: any) {
    if (this.selectVal != null) {
      return this.items.filter((location2) => {
        return ((location2[this.valField]).toString().toLowerCase().indexOf(searchVal.toString().toLowerCase()) > -1);
      });
    } else
      return [];
  }
  */

  findSelect(searchVal?: any) {

    if (this.selectVal != null) {
      return this.items.filter((location2) => {
        return ((location2[this.valField]).toString().toLowerCase() === searchVal.toString().toLowerCase());
      });
    } else
      return [];
  }



  Save() {
    if (this.sayfa == 1) {
      let datas = { selectVal: "", butceYili: "", butceTipi: "" };
      if (this.findSelect(this.selectVal).length > 0) {
        datas.selectVal = this.selectVal; datas.butceYili = this.butceYili; datas.butceTipi = this.butceTipi;
        this.modalCtrl.dismiss(datas);
      } else
        this.c_utils.GetToast('Lütfen Seçim Kayıdı Bulunamadı', 'middle', 2000, false);
    } else {
      if (this.findSelect(this.selectVal).length > 0) {
        this.modalCtrl.dismiss(this.findSelect(this.selectVal)[0]);
      } else
        this.c_utils.GetToast('Lütfen Seçim Kayıdı Bulunamadı', 'middle', 2000, false);
    }

  }

  Close() {
    this.modalCtrl.dismiss(null);
  }


  inputFocus() {

    setTimeout(() => {
      this.input.setFocus();
    }, 300);
  }

}
