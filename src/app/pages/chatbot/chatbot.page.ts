import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { NavController, LoadingController, AlertController, IonContent } from '@ionic/angular';
import { N8nAiService, ChatMessage } from '../../services/n8n-ai.service';
import { Subscription } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.page.html',
  styleUrls: ['./chatbot.page.scss'],
  standalone: false,
})
export class ChatbotPage implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild(IonContent, { static: false }) ionContent!: IonContent;
  @ViewChild('messageInput', { static: false }) messageInput!: ElementRef;

  messages: ChatMessage[] = [];
  currentMessage = '';
  isTyping = false;
  isLoading = false;
  private subscription: Subscription = new Subscription();
  private baseUrl = 'http://10.6.40.147:5671/webhook/percentile';

  // Percentile form state (UI-bound)
  percentileForm = {
    heightCm: '',
    weightKg: '',
    headCm: '',
    ageMonths: '',
    sex: 'Kız'
  };

  constructor(
    private http: HttpClient,
    private navCtrl: NavController,
    private n8nService: N8nAiService,
    private loadingController: LoadingController,
    private alertController: AlertController
  ) { 
    this.initializeChat();
  }

  ngOnInit() {
    // Component initialization
  }

  ngAfterViewInit() {
    // View'lar hazır olduğunda scroll yap
    setTimeout(() => {
      this.scrollToBottom();
    }, 100);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  private initializeChat() {
    // Başlangıç mesajlarını ekle
    const welcomeMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: 'Merhaba! Size nasıl yardımcı olabilirim?',
      timestamp: new Date(),
      isBot: true,
      type: 'text'
    };

    const optionsMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: 'Aşağıdaki seçeneklerden birini seçebilirsiniz:',
      timestamp: new Date(),
      isBot: true,
      type: 'options'
    };

    this.messages = [welcomeMessage, optionsMessage];
  }
  
  // sendMessage fonksiyonu, kullanıcı mesajını gönderir ve botun yanıtını işler.
// Sohbet akışının ana kontrol noktasıdır.
async sendMessage() {
  const trimmed = this.currentMessage?.trim();
  if (!trimmed) {
    return;
  }

  const userMessage: ChatMessage = {
    id: this.generateMessageId(),
    content: trimmed,
    timestamp: new Date(),
    isBot: false,
    type: 'text'
  };
  this.messages.push(userMessage);
  this.currentMessage = '';
  this.showTypingIndicator();

  try {
    const response: any = await this.sendChatInput(userMessage.content);
    this.hideTypingIndicator();

    // Önce: Yalnızca question alanlarını çıkarmayı dene (her formattan)
    let onlyQuestions: string[] | null = null;
    const qsFromResp = this.extractQuestions(response);
    if (qsFromResp && qsFromResp.length) {
      onlyQuestions = qsFromResp;
    }
    const rawText = this.extractBotText(response);
    if (!onlyQuestions || onlyQuestions.length === 0) {
      const qsFromRaw = this.extractQuestions(rawText);
      if (qsFromRaw && qsFromRaw.length) {
        onlyQuestions = qsFromRaw;
      }
    }
    // Eğer question listesi bulunduysa, bunları buton olarak gösterecek özel bir mesaj oluştur
    if (onlyQuestions && onlyQuestions.length) {
      const faqButtonsMessage: any = {
        id: this.generateMessageId(),
        content: 'Sık sorulan sorular:',
        timestamp: new Date(),
        isBot: true,
        type: 'text',
        formType: 'faqButtons',
        questions: onlyQuestions
      };
      this.messages.push(faqButtonsMessage);
      this.scrollToBottom();
      return;
    }

    const botText = this.stripThinkTags(rawText);

    // Son savunma: normalize edilmiş metin içinde de SSS listesini aramayı dene (kaldırıldı)
    // Sadece ana yanıt işlenir.
    
    const botMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: botText,
      timestamp: new Date(),
      isBot: true,
      type: 'text'
    };
    this.messages.push(botMessage);
    this.scrollToBottom();
  } catch (error) {
    this.hideTypingIndicator();
    await this.handleError(error);
  }
}

/**
 * Bu sadeleştirilmiş fonksiyon, yalnızca belirli bir JSON formatından
 * SSS maddelerini çıkarmaya odaklanır.
 */
// NOT: Aşağıdaki tryExtractFaqItems daha kapsamlı bir sürüm; yukarıdaki sade sürümü kaldırıyoruz

// extractFaqFromAnyText fonksiyonu artık kullanılmıyor, çünkü kod artık 
// yalnızca JSON formatını işliyor.
// NOT: selectFaq aşağıda public olarak tanımlı; bu eski kopyayı kaldırıyoruz
private tryExtractFaqItems(response: any): Array<{ question: string; count?: number }> | null {
  try {
    let payload: any = response;
    // Gelen yanıtın string olup olmadığını kontrol eder.
    if (typeof response === 'string') {
      const trimmed = response.trim();
      const colonIdx = trimmed.indexOf(':');
      // "0:{...}" gibi önekleri kaldırır.
      const maybeJsonStart = colonIdx > 0 ? trimmed.substring(colonIdx + 1).trim() : trimmed;
      // String'in JSON objesi veya dizi gibi görünüp görünmediğini kontrol eder.
      if ((maybeJsonStart.startsWith('{') && maybeJsonStart.endsWith('}')) || (maybeJsonStart.startsWith('[') && maybeJsonStart.endsWith(']'))) {
        try {
          // JSON'a çevirmeye çalışır.
          payload = JSON.parse(maybeJsonStart);
        } catch {
          // JSON çevirme başarısız olursa, regex ile metnin içinden SSS verilerini çıkarmayı dener.
          const regexItems = this.extractFaqFromAnyText(maybeJsonStart);
          return regexItems && regexItems.length ? regexItems : null;
        }
      } else {
        // Eğer string JSON gibi görünmüyorsa, doğrudan regex ile çıkarmayı dener.
        const regexItems = this.extractFaqFromAnyText(maybeJsonStart);
        return regexItems && regexItems.length ? regexItems : null;
      }
    }

    // Gelen veri bir dizi ise, ilk öğeyi alır (yaygın bir kalıp).
    if (Array.isArray(payload) && payload.length > 0) {
      payload = payload[0];
    }

    // Sayısal anahtarlı obje kalıbını ("0": {...}) ele alır.
    if (payload && typeof payload === 'object' && !payload.text) {
      const numericKey = Object.keys(payload).find(k => /^\d+$/.test(k));
      if (numericKey && payload[numericKey]) {
        payload = payload[numericKey];
      }
    }

    // Eğer bu aşamada payload hala string ise, tekrar JSON parse etmeyi veya regex kullanmayı dener.
    if (typeof payload === 'string') {
      const t = payload.trim();
      if ((t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'))) {
        try { payload = JSON.parse(t); } catch { /* devam eder */ }
      }
      if (typeof payload === 'string') {
        const regexItems = this.extractFaqFromAnyText(t);
        return regexItems && regexItems.length ? regexItems : null;
      }
    }

    if (payload && typeof payload === 'object' && payload.text) {
      const text = String(payload.text).trim();
      // Metin doğrudan JSON dizi string'i olabilir: "[{\"question\":...}]"
      if (text.startsWith('[') && text.endsWith(']')) {
        try {
          const list = JSON.parse(text);
          if (Array.isArray(list)) {
            const items = list
              .map((it: any) => ({ question: String(it?.question || '').trim(), count: it?.count }))
              .filter((it: any) => it.question);
            return items.length ? items : null;
          }
        } catch { /* devam */ }
      }
      const start = text.indexOf('[');
      const end = text.lastIndexOf(']');
      if (start !== -1 && end !== -1 && end > start) {
        const arrStr = text.substring(start, end + 1);
        let list: any = [];
        try {
          // Bu alt stringi JSON'a çevirmeye çalışır.
          list = JSON.parse(arrStr);
        } catch {
          list = [];
        }
        // Eğer çevirme başarılıysa ve bir dizi ise...
        if (Array.isArray(list)) {
          // Her bir öğeden sadece 'question' değerini alarak yeni bir dizi oluştur.
          // question değeri boşsa filtrele, sonra { question: '...' } formatına dönüştür.
          const items = list
            .map((it: any) => String(it?.question || '').trim())
            .filter((q: string) => q.length > 0)
            .map((q: string) => ({ question: q }));
    
          return items.length ? items : null;
        }
        // Geri dönüş olarak regex ile çıkarma dener.
        const regexItems = this.extractFaqFromAnyText(text);
        return regexItems && regexItems.length ? regexItems : null;
      }
      // Son çare olarak, metnin tamamında regex ile çıkarma dener.
      const regexItems = this.extractFaqFromAnyText(text);
      return regexItems && regexItems.length ? regexItems : null;
    }
    // Hiçbir format eşleşmezse null döndürür.
    return null;
  } catch {
    // Herhangi bir hata durumunda (genellikle parse hataları) null döndürür.
    return null;
  }
}

// Çok toleranslı çıkarıcı: Gürültülü metin içinde bile
// {"question": "...", "count": N} kalıplarını bulur
private extractFaqFromAnyText(text: string): Array<{ question: string; count?: number }> {
  // Metin yoksa boş bir dizi döndürür.
  if (!text) {
    return [];
  }
  const items: Array<{ question: string; count?: number }> = [];
  // {"question": "...", "count": N} kalıbını arayan regex deseni.
  const pattern = /\{\s*\"question\"\s*:\s*\"([^\"]+)\"\s*,\s*\"count\"\s*:\s*(\d+)\s*\}/g;
  let match: RegExpExecArray | null;
  // Metinde eşleşme bulmaya devam ederken döngüyü çalıştırır.
  while ((match = pattern.exec(text)) !== null) {
    // Eşleşmeden soru ve sayı değerlerini alır.
    const question = (match[1] || '').trim();
    const count = Number(match[2]);
    // Eğer soru boş değilse, listeye ekler.
    if (question) {
      items.push({ question, count: isNaN(count) ? undefined : count });
    }
  }
  return items;
}

// selectFaq fonksiyonu, bir SSS maddesi seçildiğinde onu mesaj olarak gönderir.
async selectFaq(question: string) {
  if (!question) {
    return;
  }
  // Seçilen soruyu kullanıcı mesajı gibi hemen göster
  const userMessage: ChatMessage = {
    id: this.generateMessageId(),
    content: question,
    timestamp: new Date(),
    isBot: false,
    type: 'text'
  };
  this.messages.push(userMessage);
  this.scrollToBottom();

  // Yazıyor göstergesi
  this.showTypingIndicator();
  try {
    const response: any = await this.sendChatInput(question);
    this.hideTypingIndicator();

    const rawText = this.extractBotText(response);
    const botText = this.stripThinkTags(rawText);
    const botMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: botText,
      timestamp: new Date(),
      isBot: true,
      type: 'text'
    };
    this.messages.push(botMessage);
    this.scrollToBottom();
  } catch (error) {
    this.hideTypingIndicator();
    await this.handleError(error);
  }
}

// Webhook'a chatInput ve sessionId ile istek atar
async sendChatInput(chatInput: string): Promise<any> {
  const { sessionId } = this.n8nService.getSessionInfo();
  const params = new HttpParams()
    .set('chatInput', chatInput)
    .set('sessionId', sessionId)
    .set('type', 'faq_request')
    .set('_ts', Date.now().toString());

  try {
    const response = await this.http.get(this.baseUrl, { params }).toPromise();
    console.log('Webhook cevabı:', response);
    return response;
  } catch (error) {
    console.error('Hata oluştu:', error);
    throw error;
  }
}

// Her türlü response/metin içinden sadece "question" alanlarını çıkarır
private extractQuestions(input: any): string[] | null {
  try {
    // 1) Eğer input bir obje ise ve text alanı taşıyorsa
    if (input && typeof input === 'object') {
      // text doğrudan JSON dizi string'i olabilir
      if (typeof input.text === 'string') {
        const text = input.text.trim();
        const arr = this.tryParseJsonArray(text);
        if (arr) {
          return arr
            .map((it: any) => String(it?.question || '').trim())
            .filter((q: string) => q.length > 0);
        }
        // olmazsa regex ile ara
        const regexQs = this.extractQuestionsFromText(text);
        if (regexQs.length) return regexQs;
      }
      // obje içinde gömülü bir dizi olabilir
      const arr = this.findAnyArrayWithQuestions(input);
      if (arr) return arr;
    }

    // 2) String ise önce JSON dene, sonra regex dene
    if (typeof input === 'string') {
      const trimmed = input.trim();
      // "{"text":"[...]"}" gibi gövdeleri ayıkla
      const embedded = this.tryParseEmbeddedJson(trimmed);
      if (embedded) {
        const fromEmbedded = this.extractQuestions(embedded);
        if (fromEmbedded && fromEmbedded.length) return fromEmbedded;
      }
      // doğrudan JSON array string olabilir
      const directArr = this.tryParseJsonArray(trimmed);
      if (directArr) {
        return directArr
          .map((it: any) => String(it?.question || '').trim())
          .filter((q: string) => q.length > 0);
      }
      // regex fallback
      const regexQs = this.extractQuestionsFromText(trimmed);
      if (regexQs.length) return regexQs;
    }
  } catch {
    // ignore
  }
  return null;
}

// Metin içinde {"question":"..."} kalıplarını yakalar
private extractQuestionsFromText(text: string): string[] {
  const out: string[] = [];
  if (!text) return out;
  const pattern = /\{\s*\"question\"\s*:\s*\"([^\"]+)\"/g;
  let m: RegExpExecArray | null;
  while ((m = pattern.exec(text)) !== null) {
    const q = (m[1] || '').trim();
    if (q) out.push(q);
  }
  return out;
}

// JSON array string parse etmeyi dener, başarısız olursa null
private tryParseJsonArray(text: string): any[] | null {
  try {
    if (text && text.startsWith('[') && text.endsWith(']')) {
      const arr = JSON.parse(text);
      return Array.isArray(arr) ? arr : null;
    }
  } catch { /* ignore */ }
  return null;
}

// Bir obje içinde herhangi bir yerde question alanı taşıyan dizi varsa onu çıkarır
private findAnyArrayWithQuestions(obj: any): string[] | null {
  try {
    const stack: any[] = [obj];
    const out: string[] = [];
    const pushIfQuestions = (arr: any[]) => {
      let found = false;
      for (const it of arr) {
        const q = (it && typeof it === 'object') ? String(it.question || '').trim() : '';
        if (q) { out.push(q); found = true; }
      }
      return found;
    };
    while (stack.length) {
      const cur = stack.pop();
      if (Array.isArray(cur)) {
        if (pushIfQuestions(cur)) return out;
        for (const it of cur) if (it && typeof it === 'object') stack.push(it);
      } else if (cur && typeof cur === 'object') {
        for (const k of Object.keys(cur)) {
          const v: any = cur[k];
          if (Array.isArray(v)) {
            if (pushIfQuestions(v)) return out;
            for (const it of v) if (it && typeof it === 'object') stack.push(it);
          } else if (v && typeof v === 'object') {
            stack.push(v);
          }
        }
      }
    }
  } catch { /* ignore */ }
  return null;
}
  selectQuickOption(option: string) {
    if (option?.toUpperCase() === 'PERSENTİL HESAPLAMA') {
      this.showPercentileForm();
      return;
    }
    this.currentMessage = option;
    this.sendMessage();
  }

  private stripThinkTags(text: string): string {
    if (!text) {
      return '';
    }
    // Remove <think> ... </think> blocks completely
    const withoutThink = text.replace(/<think>[\s\S]*?<\/think>/gi, '');
    return withoutThink.trim();
  }

  private extractBotText(response: any): string {
    if (response == null) {
      return '';
    }
    if (typeof response === 'string') {
      const trimmed = response.trim();
      if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
        try {
          const parsed = JSON.parse(trimmed);
          return this.formatObjectResponse(parsed);
        } catch {
          // fall back to raw string
          // try embedded JSON
          const embedded = this.tryParseEmbeddedJson(trimmed);
          if (embedded) {
            return this.formatObjectResponse(embedded);
          }
          return response;
        }
      }
      // if contains JSON somewhere inside
      if (trimmed.includes('{') || trimmed.includes('[')) {
        const embedded = this.tryParseEmbeddedJson(trimmed);
        if (embedded) {
          return this.formatObjectResponse(embedded);
        }
      }
      return response;
    }
    if (Array.isArray(response)) {
      // Join array items into readable lines
      const items = response
        .map((item: any) => {
          if (typeof item === 'string') return item;
          if (item == null) return '';
          return item.message || item.response || item.output || this.formatObjectResponse(item);
        })
        .filter((s: string) => !!s);
      return items.join('\n');
    }
    // Object response
    const formatted = this.formatObjectResponse(response);
    return formatted || '';
  }

  private formatObjectResponse(raw: any): string {
    if (!raw) return '';
    const obj = raw.data ? raw.data : raw;

    // If backend returns { text: "..." } prefer that directly
    if (typeof (obj as any).text === 'string') {
      const t = (obj as any).text.trim();
      // Try to parse if the text itself is a JSON body; otherwise return as is
      if ((t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'))) {
        try {
          const inner = JSON.parse(t);
          return this.formatObjectResponse(inner) || '';
        } catch {
          return t;
        }
      }
      return t;
    }
    if (typeof (obj as any).text === 'object' && (obj as any).text != null) {
      try {
        return this.formatObjectResponse((obj as any).text) || '';
      } catch { /* ignore */ }
    }

    // Prefer explicit text fields
    const evalText = obj.değerlendirme || obj.degerlendirme || obj.evaluation || obj.analysis;
    const summary = obj.özet || obj.ozet || obj.note || obj.summary;
    const pct = obj.percentil || obj.percentile;

    // Measurements possibly under different keys
    const table = obj.tablo || obj.measurements || obj.ölçümler || obj.olcumler;
    let measurementsText = '';
    if (table) {
      measurementsText = this.formatMeasurementsFromTable(table);
    }

    // If we found any human-friendly pieces, compose them
    const parts: string[] = [];
    if (pct !== undefined && pct !== null && pct !== '') {
      parts.push(`Persentil: ${pct}`);
    }
    if (measurementsText) {
      parts.push(measurementsText);
    }
    if (evalText) {
      parts.push(evalText);
    }
    if (summary) {
      parts.push(summary);
    }

    if (parts.length > 0) {
      return parts.join('\n');
    }

    // Fallback to common message fields
    if (obj.message || obj.response || obj.output) {
      return obj.message || obj.response || obj.output;
    }

    // Last resort: concise pretty JSON (2-space indent)
    try {
      return JSON.stringify(obj, null, 2);
    } catch {
      return String(obj);
    }
  }

  private formatMeasurementsFromTable(table: any): string {
    try {
      const entries: Array<{ label: string; value: string }> = [];
      if (Array.isArray(table)) {
        if (table.length && table[0] && table[0].label && table[0].value) {
          for (const it of table) {
            entries.push({ label: this.normalizeLabel(it.label), value: String(it.value) });
          }
        } else {
          for (const it of table) {
            if (typeof it === 'object' && it != null) {
              for (const [k, v] of Object.entries(it)) {
                entries.push({ label: this.normalizeLabel(k), value: String(v) });
              }
            }
          }
        }
      } else if (typeof table === 'object' && table != null) {
        for (const [k, v] of Object.entries(table)) {
          entries.push({ label: this.normalizeLabel(k), value: String(v) });
        }
      }

      if (!entries.length) return '';
      const lines = entries.map(e => `${e.label}: ${e.value}`);
      return lines.join('\n');
    } catch {
      return '';
    }
  }

  private normalizeLabel(key: string): string {
    if (!key) return '';
    const k = key.toLowerCase();
    if (k.includes('boy') || k.includes('height')) return 'Boy';
    if (k.includes('kilo') || k.includes('weight')) return 'Kilo';
    if (k.includes('bas') || k.includes('baş') || k.includes('head')) return 'Baş Çevresi';
    if (k.includes('age') || k.includes('ay')) return 'Yaş';
    return key.replace(/_/g, ' ');
  }

  private tryParseEmbeddedJson(text: string): any | null {
    if (typeof text !== 'string') return null;
    const firstBrace = text.indexOf('{');
    const lastBrace = text.lastIndexOf('}');
    const firstBracket = text.indexOf('[');
    const lastBracket = text.lastIndexOf(']');

    const candidates: string[] = [];
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      candidates.push(text.substring(firstBrace, lastBrace + 1));
    }
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      candidates.push(text.substring(firstBracket, lastBracket + 1));
    }

    for (const c of candidates) {
      try {
        return JSON.parse(c);
      } catch {
        // continue
      }
    }
    return null;
  }

      

  private showTypingIndicator() {
    this.isTyping = true;
    const typingMessage: ChatMessage = {
      id: 'typing',
      content: '...',
      timestamp: new Date(),
      isBot: true,
      type: 'text'
    };
    this.messages.push(typingMessage);
    this.scrollToBottom();
  }

  private hideTypingIndicator() {
    this.isTyping = false;
    this.messages = this.messages.filter(msg => msg.id !== 'typing');
  }

  private async handleError(error: any) {
    console.error('Chat error:', error);
    
    const errorMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: error?.response || 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.',
      timestamp: new Date(),
      isBot: true,
      type: 'error'
    };

    this.messages.push(errorMessage);
    this.scrollToBottom();

    // Kullanıcıya hata bildirim göster
    const alert = await this.alertController.create({
      header: 'Bağlantı Hatası',
      message: 'AI servisiyle bağlantı kurulamadı. İnternet bağlantınızı kontrol edin.',
      buttons: [
        {
          text: 'Tamam',
          role: 'cancel'
        },
        {
          text: 'Tekrar Dene',
          handler: () => {
            this.retryLastMessage();
          }
        }
      ]
    });

    await alert.present();
  }

  private retryLastMessage() {
    // Son kullanıcı mesajını tekrar gönder
    const lastUserMessage = [...this.messages].reverse().find(msg => !msg.isBot);
    if (lastUserMessage) {
      this.currentMessage = lastUserMessage.content;
      this.sendMessage();
    }
  }

  private showPercentileForm() {
    // Reset form
    this.percentileForm = { heightCm: '', weightKg: '', headCm: '', ageMonths: '', sex: 'Kız' };

    const formMessage: any = {
      id: this.generateMessageId(),
      content: '',
      timestamp: new Date(),
      isBot: true,
      type: 'text',
      formType: 'percentile'
    };
    this.messages.push(formMessage);
    this.scrollToBottom();
  }

  async submitPercentileForm() {
    const { heightCm, weightKg, headCm, ageMonths, sex } = this.percentileForm;
    if (!heightCm || !weightKg || !headCm || !ageMonths || !sex) {
      await this.handleError({ response: 'Lütfen tüm alanları doldurun.' });
      return;
    }

    // Direkt veriyi gönder, prompt yok
    const data = {
      heightCm,
      weightKg, 
      headCm,
      ageMonths,
      sex: sex.toLowerCase()
    };

    // Remove the last percentile form message (optional)
    const idx = [...this.messages].reverse().findIndex(m => (m as any).formType === 'percentile');
    if (idx !== -1) {
      const removeAt = this.messages.length - 1 - idx;
      this.messages.splice(removeAt, 1);
    }

    // Create user-friendly display message
    const displayMessage = this.createUserFriendlyMessage(data);
    
    // Send as user message with friendly display
    this.currentMessage = displayMessage;
    
    // Store the original data for backend processing
    const userMessage: ChatMessage = {
      id: this.generateMessageId(),
      content: displayMessage,
      timestamp: new Date(),
      isBot: false,
      type: 'text'
    };
    
    this.messages.push(userMessage);
    this.currentMessage = '';
    this.showTypingIndicator();

    try {
      // Send the original data to backend, not the display message
      const response: any = await this.sendChatInput(JSON.stringify(data));
      this.hideTypingIndicator();
      const rawText = this.extractBotText(response);
      const botText = this.stripThinkTags(rawText);
      const botMessage: ChatMessage = {
        id: this.generateMessageId(),
        content: botText,
        timestamp: new Date(),
        isBot: true,
        type: 'text'
      };
      this.messages.push(botMessage);
      this.scrollToBottom();
    } catch (error) {
      this.hideTypingIndicator();
      await this.handleError(error);
    }
  }

  /**
   * Creates a user-friendly message from the percentile form data
   */
  private createUserFriendlyMessage(data: any): string {
    const { heightCm, weightKg, headCm, ageMonths, sex } = data;
    
    // Fix gender text conversion - handle both Turkish and English variations
    let sexText = 'Kız';
    if (sex === 'kiz' || sex === 'kız') {
      sexText = 'Kız';
    } else if (sex === 'erkek' || sex === 'male') {
      sexText = 'Erkek';
    }
    
    return `Persentil hesaplama için veriler gönderildi:\n` +
           `• Boy: ${heightCm} cm\n` +
           `• Kilo: ${weightKg} kg\n` +
           `• Baş Çevresi: ${headCm} cm\n` +
           `• Yaş: ${ageMonths} ay\n` +
           `• Cinsiyet: ${sexText}`;
  }

  private scrollToBottom() {
    setTimeout(() => {
      if (this.ionContent) {
        this.ionContent.scrollToBottom(300);
      }
    }, 150);
  }

  private generateMessageId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  onKeyPress(event: any) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  clearChat() {
    this.messages = [];
    this.initializeChat();
    this.n8nService.resetSession();
  }

  async testN8nConnection() {
    const loading = await this.loadingController.create({
      message: 'n8n bağlantısı test ediliyor...'
    });
    await loading.present();

    try {
      await this.n8nService.testConnection().toPromise();
      await loading.dismiss();
      
      const alert = await this.alertController.create({
        header: 'Bağlantı Başarılı ✅',
        message: 'n8n webhook\'ı düzgün çalışıyor!',
        buttons: ['Tamam']
      });
      await alert.present();
    } catch (error) {
      await loading.dismiss();
      
      const alert = await this.alertController.create({
        header: 'Bağlantı Hatası ❌',
        message: 'n8n webhook\'ına bağlanılamıyor. Workflow\'unuzu kontrol edin.',
        buttons: ['Tamam']
      });
      await alert.present();
      console.error('n8n test failed:', error);
    }
  }

  trackByMessageId(index: number, message: ChatMessage): string {
    return message.id;
  }

  formatMessageTime(timestamp: Date): string {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - messageTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) {
      return 'şimdi';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} dk önce`;
    } else if (diffInMinutes < 1440) {
      const hours = Math.floor(diffInMinutes / 60);
      return `${hours} saat önce`;
    } else {
      return messageTime.toLocaleDateString('tr-TR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    }
  }

  goBack() {
    this.navCtrl.back();
  }
}
