import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController, NavController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  // Campos do formulário (vinculados via ngModel)
  usuario: string = '';
  senha: string = '';

  // Controle de estado
  mostrarSenha: boolean = false;
  carregando: boolean = false;

  // Controle de erros visuais
  erroUsuario: boolean = false;
  erroSenha: boolean = false;

  constructor(
    private router: Router,
    private toastController: ToastController,
    private navCtrl: NavController
  ) {}

  /** Alterna visibilidade da senha */
  toggleSenha(): void {
    this.mostrarSenha = !this.mostrarSenha;
  }

  /** Realiza o login com validação dos campos */
  async login(): Promise<void> {
    // Reset de erros
    this.erroUsuario = false;
    this.erroSenha = false;

    // Validações
    let valido = true;

    if (!this.usuario || this.usuario.trim() === '') {
      this.erroUsuario = true;
      valido = false;
    }

    if (!this.senha || this.senha.trim() === '') {
      this.erroSenha = true;
      valido = false;
    }

    if (!valido) {
      await this.mostrarToast('Por favor, preencha todos os campos.', 'danger');
      return;
    }

    // Simula carregamento
    this.carregando = true;

    setTimeout(async () => {
      this.carregando = false;
      await this.mostrarToast(`Bem-vindo, ${this.usuario}! 👋`, 'success');
      this.navCtrl.navigateRoot('/menu');
    }, 1000);
  }

  /** Exibe um toast de notificação */
  private async mostrarToast(mensagem: string, cor: string): Promise<void> {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2500,
      position: 'top',
      color: cor === 'success' ? 'success' : 'danger',
      cssClass: 'toast-custom',
      buttons: [{ icon: 'close', role: 'cancel' }]
    });
    await toast.present();
  }
}
