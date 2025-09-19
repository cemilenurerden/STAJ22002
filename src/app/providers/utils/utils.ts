import {
  ToastController,
  ActionSheetController,
  ModalController,
} from '@ionic/angular';
import { Injectable } from '@angular/core';
import { IHasta } from '../../models/hasta.model';

//import { AndroidInterfaceProvider } from "../akgunPlugins/androidInterfaceProvider";

@Injectable()
export class C_Utils {
  

  constructor(
    public toastCtrl: ToastController,
    public actionSheetCtrl: ActionSheetController,
    public modalCtrl: ModalController
  ) //public AndroidInterface: AndroidInterfaceProvider
  {}

  /**
   *
   * @param message_ //Mesaj içeriği
   * @param position_ //alert konumu // top,bottom,middle
   * @param duration_ //ne kadar süre ekranda kalsın
   */
  async GetToast(
    message_: string,
    position_: any,
    duration_: number,
    showCloseButton_: boolean,
    sound?: string
  ) {
    if (sound != undefined || sound != null) {
      this.getsound(sound);
    }
    let toast = await this.toastCtrl.create({
      message: message_,
      duration: duration_,
      position: position_,
    });
    toast.present();
  }

  getsound(sound: string) {
    let audio = new Audio();
    audio.src = '../../../assets/sound/' + sound;
    audio.load();
    audio.play();
  }
  /**
   *
   * @param message_ //Mesaj içeriği
   * @param position_ //alert konumu // top,bottom,middle
   * @param duration_ //ne kadar süre ekranda kalsın
   */
  async GetToastError(message_: string, position_: any, duration_: number, showCloseButton_: boolean, sesOn: boolean) {
    let toast = await this.toastCtrl.create({
        message: message_,
        duration: duration_,
        position: position_,
        cssClass: "error-toast",

        buttons: showCloseButton_ ? [
          {
            text: 'Ok',
            role: 'cancel'
          }
        ] : []

    });
    toast.present();
  }



  /**
   *
   * @param message_ //Mesaj içeriği
   * @param position_ //alert konumu // top,bottom,middle
   * @param duration_ //ne kadar süre ekranda kalsın
   * @param showCloseButton_ //kapatma butonu olsun mu
   */
  async GetToastWarning(message_: string, position_: any, duration_: number) {
    let toast = await this.toastCtrl.create({
      message: message_,
      duration: duration_,
      position: position_,
      cssClass: 'warning-toast',
    });
    //Toast bittikten sonra çalışan fonk.
    // toast.onDidDismiss(() => {
    // });

    toast.present();
  }

  /**
   *
   * @param buttons button event ve text oluşan array
   * @param header  başlık
   * @param subHeader altı başlık
   */
  async openActionSheet(buttons: any, title: any, subTitle: any) {
    const actionSheet = await this.actionSheetCtrl.create({
      header: title,
      subHeader: subTitle,
      cssClass: 'action-sheets-basic',
      buttons: buttons,
    });
    actionSheet.present();
  }

  find_in_object(my_object: any, my_criteria: any) {
    try {
      return my_object.filter(function (obj: any) {
        return Object.keys(my_criteria).every(function (c) {
          return obj[c] == my_criteria[c];
        });
      });
    } catch (error) {
      return [];
    }
  }

  sortByProperty(property: any) {
    return function (x: any, y: any) {
      return x[property] === y[property]
        ? 0
        : x[property] > y[property]
        ? 1
        : -1;
    };
  }

  /**
   * Triyaj Rengini Döndürür
   */
  getTriyajRenk(hasta: IHasta): { renk: string; renkKodu: string } {
    let renkTmp: { renk: string; renkKodu: string } = {
      renk: '-',
      renkKodu: 'gray',
    };
    try {
      if (hasta != undefined)
        switch (hasta.triyaj) {
          case 0:
            renkTmp.renkKodu = 'green';
            renkTmp.renk = 'Yeşil';
            break;
          case 1:
            renkTmp.renkKodu = 'green';
            renkTmp.renk = 'Yeşil';
            break;
          case 2:
            (renkTmp.renkKodu = '#BEA000'), (renkTmp.renk = 'Sarı');
            break;
          case 3:
            (renkTmp.renkKodu = '#BEA000'), (renkTmp.renk = 'Sarı');
            break;
          case 4:
            (renkTmp.renkKodu = 'red'), (renkTmp.renk = 'Kırmızı');
            break;
          case 5:
            (renkTmp.renkKodu = 'red'), (renkTmp.renk = 'Kırmızı');
            break;
          default:
            break;
        }
    } catch (error) {}

    return renkTmp;
  }

  /**
    *
    * @param detayFields Modal dosyası için json object
    * /*let detayFields = [
         { value: row.hastaAdiSoyadi, translate: "TEKIKSONUC.ADISOYADI" },
         { value: row.istekZamani, translate: "TEKIKSONUC.ISTEKTARIHI" },
       ];
    */


}
