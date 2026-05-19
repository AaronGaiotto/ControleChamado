import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
})
export class CadastroTecnicoPage {

  // Modelo do formulário com ngModel
  tecnico = {
    nome: '',
    especialidade: '',
    contato: '',
    situacao: 'Ativo'
  };

  // Controle de erros de validação
  erros: any = {
    nome: false,
    especialidade: false,
    contato: false
  };

  constructor(
    private chamadosService: ChamadosService,
    private toastController: ToastController,
    private router: Router
  ) {}

  /** Remove o erro de um campo específico */
  limparErro(campo: string): void {
    this.erros[campo] = false;
  }

  /** Valida o formulário e retorna true se válido */
  private validar(): boolean {
    let valido = true;

    if (!this.tecnico.nome || this.tecnico.nome.trim() === '') {
      this.erros['nome'] = true;
      valido = false;
    }

    if (!this.tecnico.especialidade) {
      this.erros['especialidade'] = true;
      valido = false;
    }

    if (!this.tecnico.contato || this.tecnico.contato.trim() === '') {
      this.erros['contato'] = true;
      valido = false;
    }

    return valido;
  }

  /** Salva o técnico no service */
  async salvar(): Promise<void> {
    // Reseta os erros
    Object.keys(this.erros).forEach(k => this.erros[k] = false);

    if (!this.validar()) {
      await this.mostrarToast('Preencha todos os campos obrigatórios.', 'warning');
      return;
    }

    // Adiciona via service
    this.chamadosService.adicionarTecnico({
      nome: this.tecnico.nome.trim(),
      especialidade: this.tecnico.especialidade,
      contato: this.tecnico.contato.trim(),
      situacao: this.tecnico.situacao
    });

    await this.mostrarToast('✅ Técnico cadastrado com sucesso!', 'success');
    this.limparFormulario();
    this.router.navigate(['/lista-tecnicos']);
  }

  /** Limpa todos os campos do formulário */
  limparFormulario(): void {
    this.tecnico = {
      nome: '',
      especialidade: '',
      contato: '',
      situacao: 'Ativo'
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
