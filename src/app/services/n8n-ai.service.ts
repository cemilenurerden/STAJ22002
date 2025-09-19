
  import { Injectable } from '@angular/core'; // Angular servis decorator'ını import eder
  import { HttpClient, HttpHeaders } from '@angular/common/http'; // HTTP istekleri yapmak için gerekli modüller
  import { Observable, throwError } from 'rxjs'; // RxJS Observable ve hata fırlatma
  import { catchError, map } from 'rxjs/operators'; // Observable üzerinde map ve hata yakalama operatorleri
  import { environment } from '../../environments/environment'; // Environment dosyasından konfigürasyonları al

  export interface ChatMessage { // Chat mesajı için tip tanımı
    id: string; // Mesajın unique ID'si
    content: string; // Mesaj içeriği
    timestamp: Date; // Mesaj zamanı
    isBot: boolean; // Mesaj bot tarafından mı gönderildi?
    type: 'text' | 'options' | 'error'; // Mesaj tipi
  }

  export interface N8nRequest { // n8n webhook'una gönderilecek request formatı
    message: string; // Kullanıcı mesajı
    userId?: string; // Opsiyonel kullanıcı ID
    sessionId?: string; // Opsiyonel session ID
    context?: any; // Ek context bilgisi
  }

  export interface N8nResponse { // n8n webhook'undan gelen yanıt formatı
    response: string; // AI yanıtı
    suggestions?: string[]; // Öneri listesi
    context?: any; // Ek context bilgisi
    error?: string; // Hata mesajı varsa
  }

  @Injectable({ // Angular servis decorator'ı
    providedIn: 'root' // Servis tüm uygulama genelinde kullanılabilir
  })
  export class N8nAiService {
    // n8n webhook URL'ini environment'tan al
    private n8nWebhookUrl = environment.n8nWebhookUrl; // n8n webhook adresi

    private sessionId: string; // Her kullanıcı için session ID
    private userId: string; // Kullanıcı ID

    constructor(private http: HttpClient) { // HttpClient dependency injection
      this.sessionId = this.generateUniqueId(); // Unique session ID oluştur
      this.userId = this.getUserId(); // User ID al veya oluştur
    }

    /**
     * n8n workflow'una mesaj gönder
     */
    sendMessage(message: string, context?: any): Observable<N8nResponse> {
      const payload: N8nRequest = { // Gönderilecek payload'u hazırla
        message: message.trim(), // Mesaj boşluklardan arındırılır
        userId: this.userId, // Kullanıcı ID ekle
        sessionId: this.sessionId, // Session ID ekle
        context: { // Ek context bilgisi ekle
          ...context, // Parametre ile gelen context
          timestamp: new Date().toISOString(), // Mesaj zamanı
          userAgent: navigator.userAgent, // Tarayıcı bilgisi
          language: 'tr' // Dil
        }
      };

      console.log('🚀 Sending to n8n:', { // Konsola loglama
        url: this.n8nWebhookUrl,
        payload: payload
      });

      const headers = new HttpHeaders({ // HTTP header ayarları
        'Content-Type': 'application/json', // JSON gönderimi
        'Accept': 'application/json', // JSON yanıt bekle
        'X-Requested-With': 'XMLHttpRequest' // AJAX istek olduğunu belirtir
      });

      // HTTP GET isteği gönder (burada POST daha doğru olabilir)
      return this.http.get<any>(this.n8nWebhookUrl, { headers })
        .pipe(
          map(response => { // Response geldiğinde işleme al
            console.log('✅ n8n Response:', response); // Konsola logla
            return this.processN8nResponse(response); // Response'u formatla
          }),
          catchError(error => { // Hata olursa yakala
            console.error('❌ n8n Error Details:', { // Hata detaylarını logla
              status: error?.status || 'unknown',
              statusText: error?.statusText || 'unknown',
              error: error?.error || 'unknown',
              url: error?.url || 'unknown',
              message: error?.message || 'unknown',
              fullError: error
            });
            return this.handleError(error); // Hata yönetimini çağır
          })
        );
    }

    /**
     * n8n'den gelen yanıtı işle
     */
    private processN8nResponse(response: any): N8nResponse {
      console.log('🔍 Processing n8n response:', response); // Logla
      
      if (!response) { // Null veya undefined kontrolü
        console.warn('⚠️ n8n returned null/undefined response'); // Uyarı logu
        return {
          response: 'N8N workflow\'unuzdan response dönmüyor. Lütfen workflow\'unuzda "Respond to Webhook" node\'u ekleyin.',
          error: 'Null response from n8n'
        };
      }

      if (response && response.success) { // Başarılı response
        return {
          response: response.message || response.data?.message || 'Yanıt alındı',
          suggestions: response.suggestions || response.data?.suggestions,
          context: response.context || response.data?.context
        };
      } else { // Başarısız veya beklenmedik format
        if (typeof response === 'string') { // String ise direkt dön
          return { response: response };
        } else if (response.message) { // Mesaj alanı varsa dön
          return {
            response: response.message,
            suggestions: response.suggestions,
            context: response.context
          };
        } else { // Diğer durumlar
          return {
            response: response.response || JSON.stringify(response) || 'N8N\'den beklenmeyen format',
            error: response.error || 'Yanıt işlenirken hata'
          };
        }
      }
    }

    /**
     * Hata yönetimi
     */
    private handleError(error: any): Observable<N8nResponse> {
      console.error('n8n API Error:', error); // Konsola hata logu
      
      let errorMessage = 'Bağlantı hatası oluştu. Lütfen tekrar deneyin.'; // Default mesaj
      
      if (error.status === 0) { // Sunucuya ulaşılamadı
        errorMessage = 'Sunucuya bağlanılamıyor. İnternet bağlantınızı kontrol edin.';
      } else if (error.status === 404) { // AI servisi bulunamadı
        errorMessage = 'AI servisi bulunamadı. Lütfen sistem yöneticinizle iletişime geçin.';
      } else if (error.status === 500) { // Sunucu hatası
        errorMessage = 'Sunucu hatası. Lütfen daha sonra tekrar deneyin.';
      } else if (error.error && error.error.message) { // Backend mesajı varsa kullan
        errorMessage = error.error.message;
      }

      const errorResponse: N8nResponse = { // Hata response formatı
        response: errorMessage,
        error: error.message || 'Bilinmeyen hata'
      };

      return throwError(() => errorResponse); // Observable olarak hata fırlat
    }

    /**
     * Unique ID oluşturucu
     */
    private generateUniqueId(): string {
      return Date.now().toString(36) + Math.random().toString(36).substr(2); // Tarih + random string
    }

    /**
     * User ID al (localStorage'dan veya oluştur)
     */
    private getUserId(): string {
      let userId = localStorage.getItem('chatUserId'); // localStorage'dan al
      if (!userId) { // Yoksa oluştur
        userId = 'user_' + this.generateUniqueId();
        localStorage.setItem('chatUserId', userId); // Sakla
      }
      return userId;
    }

    /**
     * n8n webhook URL'ini güncelle
     */
    updateWebhookUrl(url: string): void {
      this.n8nWebhookUrl = url; // Yeni URL ata
    }

    /**
     * Session'ı sıfırla
     */
    resetSession(): void {
      this.sessionId = this.generateUniqueId(); // Yeni session ID oluştur
    }

    /**
     * Current session bilgilerini al
     */
    getSessionInfo(): { sessionId: string; userId: string } {
      return {
        sessionId: this.sessionId, // Mevcut session ID
        userId: this.userId // Mevcut user ID
      };
    }

    /**
     * Test n8n bağlantısı
     */
    testConnection(): Observable<boolean> {
      const testPayload = { // Test mesajı
        message: 'test_connection',
        userId: this.userId,
        sessionId: 'test_' + this.generateUniqueId()
      };

      return this.http.post(this.n8nWebhookUrl, testPayload) // POST ile gönder
        .pipe(
          map(() => true), // Başarılıysa true döndür
          catchError(() => throwError(() => false)) // Hata olursa false döndür
        );
    }
  }

