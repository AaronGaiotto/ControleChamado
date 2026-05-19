import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ChamadosService, Chamado } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
})
export class DetalhesChamadoPage implements OnInit {

  chamado: Chamado | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService
  ) {}

  ngOnInit() {
    this.carregarChamado();
  }

  ionViewWillEnter() {
    // Recarrega ao voltar da tela de atualização
    this.carregarChamado();
  }

  /** Busca o chamado pelo ID da rota */
  carregarChamado(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      this.chamado = this.chamadosService.buscarChamadoPorId(id);
    }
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

  /** Navega para a tela de atualização de status */
  irParaAtualizarStatus(): void {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }
}
