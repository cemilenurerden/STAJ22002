import { Component, OnInit } from '@angular/core';
import { NavController, ToastController, AlertController } from '@ionic/angular';
import { LanguageService } from '../../../services/language.service';

interface Patient {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
}

interface Note {
  id: string;
  patientId: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt?: Date;
}

@Component({
  selector: 'app-notes',
  templateUrl: './notes.page.html',
  styleUrls: ['./notes.page.scss'],
  standalone: false,
})
export class NotesPage implements OnInit {

  notes: Note[] = [];
  filteredNotes: Note[] = [];
  patients: Patient[] = [];
  searchTerm: string = '';
  showAddForm: boolean = false;
  isEditMode: boolean = false;
  currentNote: Note = {
    id: '',
    patientId: 0,
    title: '',
    content: '',
    createdAt: new Date()
  };

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    private alertController: AlertController,
    public languageService: LanguageService
  ) { }

  ngOnInit() {
    this.loadNotes();
    this.loadPatients();
  }

  ionViewWillEnter() {
    this.loadNotes();
    this.loadPatients();
  }

  loadNotes() {
    try {
      const notesData = localStorage.getItem('doctorNotes');
      if (notesData) {
        this.notes = JSON.parse(notesData);
        // Tarih alanlarını Date objesine çevir
        this.notes = this.notes.map(note => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: note.updatedAt ? new Date(note.updatedAt) : undefined
        }));
      } else {
        this.notes = [];
      }
      this.filteredNotes = [...this.notes];
    } catch (error) {
      console.error('Error loading notes from localStorage:', error);
      this.notes = [];
      this.filteredNotes = [];
    }
  }

  loadPatients() {
    try {
      const patientsData = localStorage.getItem('patients');
      if (patientsData) {
        this.patients = JSON.parse(patientsData);
      } else {
        this.patients = [];
      }
    } catch (error) {
      console.error('Error loading patients from localStorage:', error);
      this.patients = [];
    }
  }

  showAddNoteModal() {
    this.isEditMode = false;
    this.currentNote = {
      id: '',
      patientId: 0,
      title: '',
      content: '',
      createdAt: new Date()
    };
    this.showAddForm = true;
  }

  editNote(note: Note) {
    this.isEditMode = true;
    this.currentNote = { ...note };
    this.showAddForm = true;
  }

  async saveNote() {
    if (!this.currentNote.patientId || !this.currentNote.title || !this.currentNote.content) {
      await this.showToast(this.languageService.getText('fillAllFields'), 'warning');
      return;
    }

    try {
      if (this.isEditMode) {
        // Düzenleme modu
        const index = this.notes.findIndex(n => n.id === this.currentNote.id);
        if (index !== -1) {
          this.notes[index] = {
            ...this.currentNote,
            updatedAt: new Date()
          };
        }
      } else {
        // Yeni not ekleme
        const newNote: Note = {
          ...this.currentNote,
          id: Date.now().toString(),
          createdAt: new Date()
        };
        this.notes.unshift(newNote);
      }

      // localStorage'a kaydet
      localStorage.setItem('doctorNotes', JSON.stringify(this.notes));
      
      // Listeyi güncelle
      this.filteredNotes = [...this.notes];
      
      // Formu kapat
      this.showAddForm = false;
      
      // Başarı mesajı göster
      const message = this.isEditMode ? 
        this.languageService.getText('noteUpdated') : 
        this.languageService.getText('noteAdded');
      await this.showToast(message, 'success');
      
    } catch (error) {
      console.error('Error saving note:', error);
      await this.showToast(this.languageService.getText('errorSavingNote'), 'danger');
    }
  }

  cancelEdit() {
    this.showAddForm = false;
    this.isEditMode = false;
  }

  async deleteNote(note: Note) {
    const alert = await this.alertController.create({
      header: this.languageService.getText('deleteNote'),
      message: `${this.languageService.getText('confirmDeleteNote')} "${note.title}"?`,
      buttons: [
        {
          text: this.languageService.getText('cancel'),
          role: 'cancel',
          cssClass: 'secondary'
        },
        {
          text: this.languageService.getText('delete'),
          role: 'destructive',
          handler: async () => {
            try {
              this.notes = this.notes.filter(n => n.id !== note.id);
              this.filteredNotes = this.filteredNotes.filter(n => n.id !== note.id);
              
              localStorage.setItem('doctorNotes', JSON.stringify(this.notes));
              
              await this.showToast(this.languageService.getText('noteDeleted'), 'success');
            } catch (error) {
              console.error('Error deleting note:', error);
              await this.showToast(this.languageService.getText('errorDeletingNote'), 'danger');
            }
          }
        }
      ]
    });

    await alert.present();
  }

  filterNotes() {
    if (!this.searchTerm.trim()) {
      this.filteredNotes = [...this.notes];
      return;
    }

    const search = this.searchTerm.toLowerCase();
    this.filteredNotes = this.notes.filter(note => 
      note.title.toLowerCase().includes(search) ||
      note.content.toLowerCase().includes(search) ||
      this.getPatientName(note.patientId).toLowerCase().includes(search)
    );
  }

  getPatientName(patientId: number): string {
    const patient = this.patients.find(p => p.id === patientId);
    return patient ? `${patient.firstName} ${patient.lastName}` : this.languageService.getText('unknownPatient');
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  goBack() {
    this.navCtrl.back();
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }

}
