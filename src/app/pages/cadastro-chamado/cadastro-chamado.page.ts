import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
})
export class CadastroChamadoPage {

  // Modelo do formulário
  chamado = {
    solicitante: '',
    setor: '',
    titulo: '',
    descricao: '',
    prioridade: '',
    tecnicoId: null as number | null,
    observacao: ''
  };

  // Lista de técnicos ativos para o select
  tecnicos: Tecnico[] = [];

  // Controle de erros de validação
  erros: any = {
    solicitante: false,
    titulo: false,
    descricao: false,
    prioridade: false,
    tecnicoId: false
  };

  constructor(
    private chamadosService: ChamadosService,
    private toastController: ToastController,
    private router: Router
  ) {}

  /** Carrega técnicos ativos ao entrar na página */
  ionViewWillEnter() {
    this.tecnicos = this.chamadosService.listarTecnicosAtivos();
  }

  /** Seleciona visualmente a prioridade */
  selecionarPrioridade(prioridade: string): void {
    this.chamado.prioridade = prioridade;
    this.limparErro('prioridade');
  }

  /** Remove o erro de um campo específico */
  limparErro(campo: string): void {
    this.erros[campo] = false;
  }

  /** Valida os campos obrigatórios */
  private validar(): boolean {
    let valido = true;

    if (!this.chamado.solicitante?.trim()) {
      this.erros['solicitante'] = true;
      valido = false;
    }
    if (!this.chamado.titulo?.trim()) {
      this.erros['titulo'] = true;
      valido = false;
    }
    if (!this.chamado.descricao?.trim()) {
      this.erros['descricao'] = true;
      valido = false;
    }
    if (!this.chamado.prioridade) {
      this.erros['prioridade'] = true;
      valido = false;
    }
    if (!this.chamado.tecnicoId) {
      this.erros['tecnicoId'] = true;
      valido = false;
    }

    return valido;
  }

  /** Salva o chamado no service */
  async salvar(): Promise<void> {
    // Reset de erros
    Object.keys(this.erros).forEach(k => this.erros[k] = false);

    if (!this.validar()) {
      await this.mostrarToast('Preencha todos os campos obrigatórios.', 'warning');
      return;
    }

    // Adiciona via service
    this.chamadosService.adicionarChamado({
      solicitante: this.chamado.solicitante.trim(),
      setor: this.chamado.setor.trim(),
      titulo: this.chamado.titulo.trim(),
      descricao: this.chamado.descricao.trim(),
      prioridade: this.chamado.prioridade,
      tecnicoId: this.chamado.tecnicoId!,
      tecnicoNome: '',
      observacao: this.chamado.observacao
    });

    await this.mostrarToast('✅ Chamado aberto com sucesso!', 'success');
    this.limparFormulario();
    this.router.navigate(['/lista-chamados']);
  }

  /** Limpa o formulário */
  limparFormulario(): void {
    this.chamado = {
      solicitante: '',
      setor: '',
      titulo: '',
      descricao: '',
      prioridade: '',
      tecnicoId: null,
      observacao: ''
    };
    Object.keys(this.erros).forEach(k => this.erros[k] = false);
  }

  /** Exibe um toast de notificação */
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
