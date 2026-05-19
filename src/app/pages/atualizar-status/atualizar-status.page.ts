import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
})
export class AtualizarStatusPage implements OnInit {

  chamado: Chamado | undefined;
  chamadoId: number = 0;

  // Status selecionado e observação
  novoStatus: string = '';
  observacao: string = '';
  erroStatus: boolean = false;

  // Opções de status disponíveis
  statusDisponiveis = [
    {
      valor: 'Aberto',
      classe: 'aberto',
      icone: 'folder-open-outline',
      descricao: 'Aguardando atendimento'
    },
    {
      valor: 'Em atendimento',
      classe: 'em-atendimento',
      icone: 'construct-outline',
      descricao: 'Em processo de resolução'
    },
    {
      valor: 'Concluído',
      classe: 'concluido',
      icone: 'checkmark-circle-outline',
      descricao: 'Problema resolvido'
    },
    {
      valor: 'Cancelado',
      classe: 'cancelado',
      icone: 'close-circle-outline',
      descricao: 'Chamado cancelado'
    }
  ];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService,
    private toastController: ToastController
  ) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.chamadoId = parseInt(idParam, 10);
      this.chamado = this.chamadosService.buscarChamadoPorId(this.chamadoId);

      // Pré-carrega o status atual
      if (this.chamado) {
        this.novoStatus = this.chamado.status;
        this.observacao = this.chamado.observacao || '';
      }
    }
  }

  /** Define o status selecionado */
  selecionarStatus(status: string): void {
    this.novoStatus = status;
    this.erroStatus = false;
  }

  /** Retorna a classe CSS do status */
  getStatusClass(status: string): string {
    const map: { [key: string]: string } = {
      'Aberto': 'aberto',
      'Em atendimento': 'em-atendimento',
      'Concluído': 'concluido',
      'Cancelado': 'cancelado'
    };
    return map[status] || 'aberto';
  }

  /** Salva a atualização do status */
  async salvar(): Promise<void> {
    if (!this.novoStatus) {
      this.erroStatus = true;
      await this.mostrarToast('Selecione um status.', 'warning');
      return;
    }

    const atualizado = this.chamadosService.atualizarStatus(
      this.chamadoId,
      this.novoStatus,
      this.observacao
    );

    if (atualizado) {
      await this.mostrarToast('✅ Status atualizado com sucesso!', 'success');
      this.router.navigate(['/detalhes-chamado', this.chamadoId]);
    } else {
      await this.mostrarToast('Erro ao atualizar o status.', 'danger');
    }
  }

  /** Exibe toast de notificação */
  private async mostrarToast(mensagem: string, cor: string): Promise<void> {
    const toast = await this.toastController.create({
      message: mensagem,
      duration: 2500,
      position: 'top',
      color: cor,
      buttons: [{ icon: 'close', role: 'cancel' }]
    });
    await toast.present();
  }
}
