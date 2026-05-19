import { Injectable } from '@angular/core';

// =============================================
// INTERFACES DE TIPAGEM
// =============================================

export interface Tecnico {
  id: number;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: string;
  dataCadastro: string;
}

export interface Chamado {
  id: number;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: string;
  dataAbertura: string;
  tecnicoId: number;
  tecnicoNome: string;
  status: string;
  observacao: string;
  dataAtualizacao?: string;
}

// =============================================
// SERVICE PRINCIPAL
// =============================================

@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // Arrays principais de dados
  private chamados: Chamado[] = [];
  private tecnicos: Tecnico[] = [];

  // Contadores para IDs únicos
  private proximoIdChamado: number = 1;
  private proximoIdTecnico: number = 1;

  constructor() {
    // Carrega dados iniciais de demonstração
    this.carregarDadosIniciais();
  }

  // =============================================
  // DADOS INICIAIS DE EXEMPLO
  // =============================================

  private carregarDadosIniciais(): void {
    // Técnicos de demonstração
    this.tecnicos = [
      {
        id: 1,
        nome: 'Carlos Eduardo Silva',
        especialidade: 'Hardware',
        contato: '(11) 99999-1111',
        situacao: 'Ativo',
        dataCadastro: new Date().toLocaleDateString('pt-BR')
      },
      {
        id: 2,
        nome: 'Mariana Oliveira Santos',
        especialidade: 'Software',
        contato: '(11) 99999-2222',
        situacao: 'Ativo',
        dataCadastro: new Date().toLocaleDateString('pt-BR')
      },
      {
        id: 3,
        nome: 'Rafael Souza Lima',
        especialidade: 'Rede',
        contato: '(11) 99999-3333',
        situacao: 'Ativo',
        dataCadastro: new Date().toLocaleDateString('pt-BR')
      }
    ];
    this.proximoIdTecnico = 4;

    // Chamados de demonstração
    const hoje = new Date().toLocaleDateString('pt-BR');
    this.chamados = [
      {
        id: 1,
        solicitante: 'João Pereira',
        setor: 'Financeiro',
        titulo: 'Computador não liga',
        descricao: 'O computador da recepção não está ligando após a queda de energia ontem.',
        prioridade: 'Alta',
        dataAbertura: hoje,
        tecnicoId: 1,
        tecnicoNome: 'Carlos Eduardo Silva',
        status: 'Aberto',
        observacao: ''
      },
      {
        id: 2,
        solicitante: 'Ana Costa',
        setor: 'RH',
        titulo: 'Sistema lento',
        descricao: 'O sistema de folha de pagamento está muito lento, impossível trabalhar.',
        prioridade: 'Média',
        dataAbertura: hoje,
        tecnicoId: 2,
        tecnicoNome: 'Mariana Oliveira Santos',
        status: 'Em atendimento',
        observacao: 'Verificando processo em background.'
      },
      {
        id: 3,
        solicitante: 'Marcos Rodrigues',
        setor: 'Diretoria',
        titulo: 'Sem internet',
        descricao: 'Diretoria sem acesso à internet desde as 09h.',
        prioridade: 'Urgente',
        dataAbertura: hoje,
        tecnicoId: 3,
        tecnicoNome: 'Rafael Souza Lima',
        status: 'Concluído',
        observacao: 'Roteador reiniciado. Problema resolvido.'
      }
    ];
    this.proximoIdChamado = 4;
  }

  // =============================================
  // MÉTODOS DE TÉCNICOS
  // =============================================

  /** Adiciona um novo técnico ao array */
  adicionarTecnico(tecnico: Omit<Tecnico, 'id' | 'dataCadastro'>): Tecnico {
    const novoTecnico: Tecnico = {
      ...tecnico,
      id: this.proximoIdTecnico++,
      dataCadastro: new Date().toLocaleDateString('pt-BR')
    };
    this.tecnicos.push(novoTecnico);
    return novoTecnico;
  }

  /** Retorna todos os técnicos cadastrados */
  listarTecnicos(): Tecnico[] {
    return [...this.tecnicos];
  }

  /** Busca um técnico pelo ID */
  buscarTecnicoPorId(id: number): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  /** Exclui um técnico pelo ID */
  excluirTecnico(id: number): boolean {
    const index = this.tecnicos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tecnicos.splice(index, 1);
      return true;
    }
    return false;
  }

  /** Retorna apenas técnicos ativos */
  listarTecnicosAtivos(): Tecnico[] {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  // =============================================
  // MÉTODOS DE CHAMADOS
  // =============================================

  /** Adiciona um novo chamado ao array */
  adicionarChamado(chamado: Omit<Chamado, 'id' | 'dataAbertura' | 'status'>): Chamado {
    const tecnico = this.buscarTecnicoPorId(chamado.tecnicoId);
    const novoChamado: Chamado = {
      ...chamado,
      id: this.proximoIdChamado++,
      dataAbertura: new Date().toLocaleDateString('pt-BR'),
      tecnicoNome: tecnico ? tecnico.nome : 'Não informado',
      status: 'Aberto'
    };
    this.chamados.push(novoChamado);
    return novoChamado;
  }

  /** Retorna todos os chamados */
  listarChamados(): Chamado[] {
    return [...this.chamados];
  }

  /** Busca um chamado pelo ID */
  buscarChamadoPorId(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  /** Exclui um chamado pelo ID */
  excluirChamado(id: number): boolean {
    const index = this.chamados.findIndex(c => c.id === id);
    if (index !== -1) {
      this.chamados.splice(index, 1);
      return true;
    }
    return false;
  }

  /** Atualiza o status de um chamado */
  atualizarStatus(id: number, novoStatus: string, observacao: string): boolean {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = novoStatus;
      chamado.observacao = observacao;
      chamado.dataAtualizacao = new Date().toLocaleDateString('pt-BR');
      return true;
    }
    return false;
  }

  // =============================================
  // MÉTODOS DE RESUMO / ESTATÍSTICAS
  // =============================================

  /** Retorna contagem total de chamados */
  totalChamados(): number {
    return this.chamados.length;
  }

  /** Retorna contagem por status */
  chamadosPorStatus(): { [key: string]: number } {
    const resultado: { [key: string]: number } = {
      'Aberto': 0,
      'Em atendimento': 0,
      'Concluído': 0,
      'Cancelado': 0
    };
    this.chamados.forEach(c => {
      if (resultado[c.status] !== undefined) {
        resultado[c.status]++;
      }
    });
    return resultado;
  }

  /** Retorna contagem por prioridade */
  chamadosPorPrioridade(): { [key: string]: number } {
    const resultado: { [key: string]: number } = {
      'Baixa': 0,
      'Média': 0,
      'Alta': 0,
      'Urgente': 0
    };
    this.chamados.forEach(c => {
      if (resultado[c.prioridade] !== undefined) {
        resultado[c.prioridade]++;
      }
    });
    return resultado;
  }
}
