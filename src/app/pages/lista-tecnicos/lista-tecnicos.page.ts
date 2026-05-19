import { Component } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
})
export class ListaTecnicosPage {

  tecnicos: Tecnico[] = [];

  // Paleta de cores para avatares
  private avatarColors = [
    '#2563EB', '#10B981', '#F59E0B', '#EF4444',
    '#8B5CF6', '#06B6D4', '#EC4899', '#14B8A6'
  ];

  constructor(
    private chamadosService: ChamadosService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  /** Atualiza a lista sempre que a página é exibida */
  ionViewWillEnter() {
    this.carregarTecnicos();
  }

  /** Carrega a lista de técnicos do service */
  carregarTecnicos(): void {
    this.tecnicos = this.chamadosService.listarTecnicos();
  }

  /** Retorna uma cor de avatar baseada no índice */
  getAvatarColor(index: number): string {
    return this.avatarColors[index % this.avatarColors.length];
  }

  /** Exibe confirmação antes de excluir o técnico */
  async confirmarExclusao(tecnico: Tecnico): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Excluir Técnico',
      message: `Deseja excluir o técnico <strong>${tecnico.nome}</strong>? Esta ação não pode ser desfeita.`,
      cssClass: 'alert-custom',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Excluir',
          cssClass: 'btn-confirm-danger',
          handler: () => {
            this.excluirTecnico(tecnico.id);
          }
        }
      ]
    });
    await alert.present();
  }

  /** Remove o técnico do service e atualiza a lista */
  private async excluirTecnico(id: number): Promise<void> {
    const removido = this.chamadosService.excluirTecnico(id);
    if (removido) {
      this.carregarTecnicos();
      await this.mostrarToast('Técnico excluído com sucesso.', 'success');
    }
  }

  /** Exibe um toast de notificação */
  private async mostrarToast(mensagem: string, cor: string): Promise<void> {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2000,
      position: 'top',
      color: cor,
      buttons: [{ icon: 'close', role: 'cancel' }]
    });
    await toast.present();
  }
}
