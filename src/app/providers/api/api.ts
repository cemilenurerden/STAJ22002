import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { timeout } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { HttpResponse } from '@angular/common/http';

import { settings, account } from '../../pages';
import { HTTP } from '@ionic-native/http/ngx';

/**
 *
 * Api is a generic REST Api handler. Set your API url first.
 */
@Injectable()
export class Api {

  //public url: string = 'http://10.6.20.37:8080/';
  public Type_;//Angular:0, Native:1;
  headers = new HttpHeaders();

  constructor(public http: HttpClient, public httpNative: HTTP) {

    //  this.httpNative.setSSLCertMode('nocheck');
    this.Type_ = 0;

    /*this.headers=new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
  });*/



  }



  getApi(endpoint: string, params?: any, headers?: any) {

    let result;
    /*if (!reqOpts) {
      reqOpts = {
        params: new HttpParams()
      };
    }*/

    // Support easy query params for GET requests
    let reqOpts = new HttpParams();
    if (params) {

      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }

    result = this.http.get(settings.Ser_Url + '/' + endpoint, { headers: headers, params: params, withCredentials: false, observe: 'response' });

    return result;
  }


  get(endpoint: string, params?: any, headers?: any) {

    let result;
    /*if (!reqOpts) {
      reqOpts = {
        params: new HttpParams()
      };
    }*/

    // Support easy query params for GET requests
    let reqOpts = new HttpParams();
    if (params) {

      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }

    result = this.http.get(settings.Ser_Url + '/' + endpoint + "?tgt=" + account.tgt + "&username=" + account.username, { headers: headers, params: params, withCredentials: false, observe: 'response' });

    return result;
  }
  query(endpoint: string, params?: any, headers?: any) {

    let result;

    result = this.http.get(settings.Ser_Url + '/' + endpoint, { headers: headers, params: params, withCredentials: false, observe: 'response' });

    return result;
  }
  get2(endpoint: string, params?: any) {
    this.headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
    });
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }

    result = this.http.get(settings.Ser_Url + "/api/get2" + "?tgt=" + account.tgt + "&username=" + account.username + "&service=" + endpoint + "&cookie=" + account.cookie, {
      params: params, headers: this.headers,
      withCredentials: true, observe: 'response'
    }).pipe(timeout(5000000));

    return result;
  }

  getDmDocument(endpoint: string, params?: any) {
    this.headers = new HttpHeaders({
      //'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
      //'Content-Type': 'application/x-www-form-urlencoded; charset=ISO-8859-9',
      'Content-Type': 'image/png;charset=UTF-8',
      'Accept': 'image/png'
    });
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }

    result = this.http.get(settings.Ser_Url + "/api/getDmDocument" + "?tgt=" + account.tgt + "&username=" + account.username + "&service=" + endpoint + "&cookie=" + account.cookie, {
      params: params, headers: this.headers,
      withCredentials: true, observe: 'response', responseType: 'blob'
    }).pipe(timeout(5000000));

    return result;
  }


  post2(endpoint: string, params?: any) {
    let result;

    this.headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
    });
    //let reqOpts = new HttpParams();
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }

    result = this.http.post(settings.Ser_Url + "/api/post2" + "?tgt=" + account.tgt + "&username=" + account.username + "&service=" + endpoint + "&cookie=" + account.cookie + "&cookie=" + account.cookie, params);

    return result;
  }
  
  postMethodIkbs(endpoint: string, params?: any, personelAdi?: string, personelSoyadi?: any, kimlikNo?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString(),
      personelAdi: "",
      personelSoyadi: "",
      kimlikNo: kimlikNo
    };

    result = this.http.post(settings.Ser_Url + "/api/postIkbs", params);

    return result;
  }

  postIkbs(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };

    result = this.http.post(settings.Ser_Url + "/api/postIkbs", params);

    return result;
  }

  postMethod(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost",
      data: reqOpts.toString()
    };

    result = this.http.post(settings.Ser_Url + "/api/postMethod", params);

    return result;
  }
  postSignature(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();


    params.cookie = account.cookie;
    params.service = endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost";
    params.data = reqOpts.toString();


    result = this.http.post(settings.Ser_Url + "/api/post-signature", params);

    return result;
  }

  postRadyoloji(endpoint: string, params?: any) {

    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };
    result = this.http.post(settings.Ser_Url + "/api/post-radyoloji", params);

    return result;
  }

  postBasiFoto(endpoint: string, params?: any, shap?: string, vizit?: any, base?: any, basiNot?: any) {

    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost",
      data: reqOpts.toString(),
      shapshot: shap,
      vizitBasiYarasiId: vizit,
      base64: base,
      not: basiNot
    };

    result = this.http.post(settings.Ser_Url + "/api/post-basi-foto", params);

    return result;
  }

  postRadyolojiHasta(endpoint: string, params?: any) {
    // let result;

    // this.headers = new HttpHeaders({
    //   'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
    // });
    // //let reqOpts = new HttpParams();
    // let reqOpts = new HttpParams();
    // if (params) {
    //   for (let k in params) {
    //     reqOpts = reqOpts.set(k, params[k]);
    //   }
    // }

    // result = this.http.post(settings.Ser_Url + "/api/post-radyoloji" + "?tgt=" + account.tgt + "&username=" + account.username + "&service=" + endpoint + "&cookie=" + account.cookie + "&cookie=" + account.cookie, params);

    // return result;

    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };
    result = this.http.post(settings.Ser_Url + "/api/post-radyoloji-hasta", params);

    return result;
  }

  postRadyolojiRapor(endpoint: string, params?: any) {

    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };
    result = this.http.post(settings.Ser_Url + "/api/post-radyoloji-rapor", params);

    return result;
  }

  postLaboratuvar(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };
    result = this.http.post(settings.Ser_Url + "/api/post-laboratuvar", params);

    return result;
  }

  postOmk(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };

    result = this.http.post(settings.Ser_Url + "/api/postOmk", params);

    return result;

  }
  postTbs(endpoint: string, params?: any) {
    let result;
    let reqOpts = new HttpParams();
    if (params) {
      for (let k in params) {
        reqOpts = reqOpts.set(k, params[k]);
      }
    }
    params = {
      cookie: account.cookie,
      service: endpoint + "?tgt=" + account.tgt + "&username=" + account.username + "&service=localhost" + "&code=" + settings.KURUM_KODU,
      data: reqOpts.toString()
    };

    result = this.http.post(settings.Ser_Url + "/api/postTbs", params);

    return result;

  }
  postRequest(endpoint: string, body?: any) {
    let result;
    result = this.http.post(endpoint, body);

    return result;
  }

  postLocal(endpoint: string, params?: any, reqOpts?: any) {

    let result;



    if (this.Type_ == 0) {

      result = this.http.post(settings.HBYS_URL + '/' + endpoint, params + "&tgt=" + account.tgt + "&username=" + account.username, {
        withCredentials: true, observe: 'response', headers: reqOpts
      });



    } else
      if (this.Type_ == 1) {
        result = this.http.get(settings.HBYS_URL + '/' + endpoint + "?tgt=" + account.tgt + "&username=" + account.username, params);
      }
    return result;
  }



  post(endpoint: string, body: any, reqOpts?: any): Observable<any> {
    // Varsayılan HTTP seçenekleri (observe tipini literal tut)
    let options: { withCredentials: boolean; observe: 'response'; headers?: HttpHeaders } = {
      withCredentials: true,
      observe: 'response'
    };

    // Bu çağrı özelinde form-encoded istenirse dönüştür
    if (reqOpts?.asForm === true) {
      let form = new HttpParams();
      if (body && typeof body === 'object') {
        for (const key of Object.keys(body)) {
          const value = body[key];
          if (value !== undefined && value !== null) {
            form = form.set(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
          }
        }
      }
      const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' });
      options.headers = headers;
      body = form.toString();
    }

    // İsteğe bağlı ek header/seçenek birleştirme
    if (reqOpts?.headers) {
      options = { ...options, headers: reqOpts.headers };
    }

    const result = this.http.post<Object>(settings.Ser_Url + endpoint, body, options).pipe(shareReplay(1));

    return result;
  }

  postTicket(endpoint: string, body: any, reqOpts?: any): Observable<any> {
    // shareReplay(1) yerine share() kullanılabilir, eğer sadece ilk paylaşımı istiyorsanız
    const options: { withCredentials: boolean; observe: 'response'; headers?: HttpHeaders } = {
      withCredentials: true,
      observe: 'response'
    };
    const result = this.http.post<Object>(settings.Ser_Url + endpoint, body, options).pipe(shareReplay(1));

    return result;
  }


  put(endpoint: string, body: any, reqOpts?: any) {
    if (this.Type_ == 0) {
      return this.http.put(settings.HBYS_URL + '/' + endpoint, body, reqOpts);
    } else if (this.Type_ == 1) {
      return this.http.put(settings.HBYS_URL + '/' + endpoint, body, reqOpts);
    }
    return null;
  }
  
  delete(endpoint: string, reqOpts?: any) {
    if (this.Type_ == 0) {
      return this.http.delete(settings.HBYS_URL + '/' + endpoint, reqOpts);
    } else if (this.Type_ == 1) {
      return this.http.delete(settings.HBYS_URL + '/' + endpoint, reqOpts);
    }
    return null;
  }

  patch(endpoint: string, body: any, reqOpts?: any) {
    return this.http.patch(settings.HBYS_URL + '/' + endpoint, body, reqOpts);
  }
}
