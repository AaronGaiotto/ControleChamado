import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
})
export class ListaChamadosPage {

  chamados: Chamado[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) {}

  /** Atualiza a lista sempre que a página é exibida */
  ionViewWillEnter() {
    this.carregarChamados();
  }

  /** Carrega chamados do service */
  carregarChamados(): void {
    this.chamados = this.chamadosService.listarChamados();
  }

  /** Navega para os detalhes do chamado */
  verDetalhes(id: number): void {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  /** Retorna a classe CSS para o status */
  getStatusClass(status: string): string {
    const map: { [key: string]: string } = {
      'Aberto': 'aberto',
      'Em atendimento': 'em-atendimento',
      'Concluído': 'concluido',
      'Cancelado': 'cancelado'
    };
    return map[status] || 'aberto';
  }

  /** Retorna a classe CSS para a prioridade */
  getPrioridadeClass(prioridade: string): string {
    const map: { [key: string]: string } = {
      'Baixa': 'baixa',
      'Média': 'media',
      'Alta': 'alta',
      'Urgente': 'urgente'
    };
    return map[prioridade] || 'baixa';
  }

  /** Retorna o ícone para a prioridade */
  getPrioridadeIcon(prioridade: string): string {
    const map: { [key: string]: string } = {
      'Baixa': 'arrow-down-circle-outline',
      'Média': 'remove-circle-outline',
      'Alta': 'arrow-up-circle-outline',
      'Urgente': 'flame-outline'
    };
    return map[prioridade] || 'help-circle-outline';
  }

  /** Exibe confirmação antes de excluir o chamado */
  async confirmarExclusao(chamado: Chamado): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Excluir Chamado',
      message: `Deseja excluir o chamado <strong>#${chamado.id} - ${chamado.titulo}</strong>?`,
      cssClass: 'alert-custom',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          cssClass: 'btn-confirm-danger',
          handler: () => { this.excluirChamado(chamado.id); }
        }
      ]
    });
    await alert.present();
  }

  /** Remove o chamado do service */
  private async excluirChamado(id: number): Promise<void> {
    const removido = this.chamadosService.excluirChamado(id);
    if (removido) {
      this.carregarChamados();
      const toast = await this.toastController.create({
        message: 'Chamado excluído com sucesso.',
        duration: 2000,
        position: 'top',
        color: 'success'
      });
      await toast.present();
    }
  }
}
