import { Component, OnInit } from '@angular/core';
import { ChamadosService } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
})
export class ResumoPage implements OnInit {

  totalChamados: number = 0;
  porStatus: { [key: string]: number } = {};
  porPrioridade: { [key: string]: number } = {};

  constructor(private chamadosService: ChamadosService) {}

  ngOnInit() {
    this.carregarDados();
  }

  /** Recarrega dados ao entrar na página */
  ionViewWillEnter() {
    this.carregarDados();
  }

  /** Carrega todos os dados do dashboard */
  carregarDados(): void {
    this.totalChamados = this.chamadosService.totalChamados();
    this.porStatus = this.chamadosService.chamadosPorStatus();
    this.porPrioridade = this.chamadosService.chamadosPorPrioridade();
  }

  /**
   * Calcula o percentual de um valor em relação ao total.
   * Retorna 0 se o total for 0 para evitar divisão por zero.
   */
  getPercentual(valor: number): number {
    if (this.totalChamados === 0) return 0;
    return Math.round((valor / this.totalChamados) * 100);
  }
}
