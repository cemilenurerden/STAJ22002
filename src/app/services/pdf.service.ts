import { Injectable } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Injectable({ providedIn: 'root' })
export class PdfService {

  async exportElementAsPdf(elementId: string, filename: string = 'rapor.pdf'): Promise<void> {
    try {
      const element = document.getElementById(elementId);
      if (!element) {
        throw new Error(`Element bulunamadı: ${elementId}`);
      }

      // Loading göstergesi ekle
      this.showLoadingIndicator();

      // HTML'i canvas'a çevir
      const canvas = await html2canvas(element, { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });

      // Canvas'ı resim olarak al
      const imgData = canvas.toDataURL('image/png');
      
      // PDF oluştur
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 20;
      const imgWidth = pageWidth - (margin * 2);
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // Resmi PDF'e ekle
      let heightLeft = imgHeight;
      let position = margin;

      // İlk sayfa
      pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= (pageHeight - (margin * 2));

      // Gerekirse ek sayfalar ekle
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, imgWidth, imgHeight);
        heightLeft -= (pageHeight - (margin * 2));
      }

      // PDF'i indir
      pdf.save(filename);
      
      this.hideLoadingIndicator();
      console.log('PDF başarıyla oluşturuldu:', filename);
      
    } catch (error) {
      this.hideLoadingIndicator();
      console.error('PDF oluşturulurken hata:', error);
      throw error;
    }
  }

  async exportPatientReport(patientData: any, measurements: any[], filename?: string): Promise<void> {
    try {
      // Geçici bir div oluştur
      const tempDiv = document.createElement('div');
      tempDiv.id = 'temp-pdf-content';
      tempDiv.style.position = 'absolute';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '-9999px';
      tempDiv.style.width = '800px';
      tempDiv.style.backgroundColor = 'white';
      tempDiv.style.padding = '20px';
      tempDiv.style.fontFamily = 'Arial, sans-serif';
      
      // Hasta raporu HTML'ini oluştur
      tempDiv.innerHTML = this.generatePatientReportHTML(patientData, measurements);
      
      // DOM'a ekle
      document.body.appendChild(tempDiv);
      
      // PDF oluştur
      const defaultFilename = `Hasta_Raporu_${patientData.name || 'Bilinmeyen'}_${new Date().toISOString().split('T')[0]}.pdf`;
      await this.exportElementAsPdf('temp-pdf-content', filename || defaultFilename);
      
      // Geçici div'i kaldır
      document.body.removeChild(tempDiv);
      
    } catch (error) {
      console.error('Hasta raporu PDF oluşturulurken hata:', error);
      throw error;
    }
  }

  private generatePatientReportHTML(patientData: any, measurements: any[]): string {
    const currentDate = new Date().toLocaleDateString('tr-TR');
    
    return `
      <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
        <div style="text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 20px;">
          <h1 style="color: #2c3e50; margin: 0;">🏥 Hasta Takip Raporu</h1>
          <p style="color: #7f8c8d; margin: 10px 0;">Oluşturulma Tarihi: ${currentDate}</p>
        </div>
        
        <div style="margin-bottom: 30px;">
          <h2 style="color: #34495e; border-left: 4px solid #3498db; padding-left: 15px;">👤 Hasta Bilgileri</h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; width: 30%;">Ad Soyad:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${patientData.name || 'Belirtilmemiş'}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Doğum Tarihi:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${patientData.birthDate || 'Belirtilmemiş'}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Cinsiyet:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${patientData.gender || 'Belirtilmemiş'}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Yaş (Ay):</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${patientData.ageMonths || 'Belirtilmemiş'}</td>
            </tr>
          </table>
        </div>
        
        <div style="margin-bottom: 30px;">
          <h2 style="color: #34495e; border-left: 4px solid #e74c3c; padding-left: 15px;">📊 Ölçüm Geçmişi</h2>
          ${measurements.length > 0 ? this.generateMeasurementsTable(measurements) : '<p style="color: #7f8c8d; text-align: center;">Henüz ölçüm kaydı bulunmuyor.</p>'}
        </div>
        
        <div style="margin-bottom: 30px;">
          <h2 style="color: #34495e; border-left: 4px solid #f39c12; padding-left: 15px;">📈 Büyüme Grafiği</h2>
          <p style="color: #7f8c8d; text-align: center; font-style: italic;">Grafik görseli burada gösterilecek</p>
        </div>
        
        <div style="margin-bottom: 30px;">
          <h2 style="color: #34495e; border-left: 4px solid #9b59b6; padding-left: 15px;">⚠️ Risk Değerlendirmesi</h2>
          <p style="color: #7f8c8d; text-align: center; font-style: italic;">Risk analizi sonuçları burada gösterilecek</p>
        </div>
        
        <div style="margin-top: 40px; text-align: center; border-top: 1px solid #ddd; padding-top: 20px;">
          <p style="color: #7f8c8d; font-size: 12px;">
            Bu rapor MediPercentAI uygulaması tarafından otomatik olarak oluşturulmuştur.
          </p>
        </div>
      </div>
    `;
  }

  private generateMeasurementsTable(measurements: any[]): string {
    const sortedMeasurements = [...measurements].sort((a, b) => 
      new Date(b.dateISO).getTime() - new Date(a.dateISO).getTime()
    );
    
    return `
      <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
        <thead>
          <tr style="background-color: #2c3e50; color: white;">
            <th style="padding: 12px; border: 1px solid #34495e;">Tarih</th>
            <th style="padding: 12px; border: 1px solid #34495e;">Yaş (Ay)</th>
            <th style="padding: 12px; border: 1px solid #34495e;">Kilo (kg)</th>
            <th style="padding: 12px; border: 1px solid #34495e;">Boy (cm)</th>
            <th style="padding: 12px; border: 1px solid #34495e;">Baş Çevresi (cm)</th>
          </tr>
        </thead>
        <tbody>
          ${sortedMeasurements.map((measurement, index) => `
            <tr style="background-color: ${index % 2 === 0 ? '#f8f9fa' : 'white'};">
              <td style="padding: 12px; border: 1px solid #dee2e6;">${new Date(measurement.dateISO).toLocaleDateString('tr-TR')}</td>
              <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">${measurement.ageMonths}</td>
              <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">${measurement.weightKg || '-'}</td>
              <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">${measurement.lengthCm || '-'}</td>
              <td style="padding: 12px; border: 1px solid #dee2e6; text-align: center;">${measurement.headCm || '-'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  private showLoadingIndicator(): void {
    // Basit loading göstergesi
    const loading = document.createElement('div');
    loading.id = 'pdf-loading';
    loading.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    `;
    loading.innerHTML = `
      <div style="background: white; padding: 20px; border-radius: 8px; text-align: center;">
        <div style="margin-bottom: 10px;">📄 PDF oluşturuluyor...</div>
        <div style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #3498db; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
      </div>
      <style>
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    `;
    document.body.appendChild(loading);
  }

  private hideLoadingIndicator(): void {
    const loading = document.getElementById('pdf-loading');
    if (loading) {
      document.body.removeChild(loading);
    }
  }
}
