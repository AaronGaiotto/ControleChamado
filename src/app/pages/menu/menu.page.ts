import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, NavController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage implements OnInit {

  // Estatísticas para o dashboard
  totalChamados: number = 0;
  totalTecnicos: number = 0;
  abertos: number = 0;

  constructor(
    private router: Router,
    private alertController: AlertController,
    private chamadosService: ChamadosService,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    this.atualizarEstatisticas();
  }

  // Atualiza sempre que a página é exibida
  ionViewWillEnter() {
    this.atualizarEstatisticas();
  }

  /** Atualiza os totais do dashboard */
  atualizarEstatisticas(): void {
    this.totalChamados = this.chamadosService.totalChamados();
    this.totalTecnicos = this.chamadosService.listarTecnicos().length;

    const porStatus = this.chamadosService.chamadosPorStatus();
    this.abertos = porStatus['Aberto'] || 0;
  }

  navegar(rota: string): void {
    this.navCtrl.navigateRoot(rota);
  }

  /** Solicita confirmação e realiza logout */
  async sair(): Promise<void> {
    const alert = await this.alertController.create({
      header: 'Sair do Sistema',
      message: 'Deseja realmente sair do sistema?',
      cssClass: 'alert-custom',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
          cssClass: 'btn-cancel'
        },
        {
          text: 'Sair',
          cssClass: 'btn-confirm-danger',
          handler: () => {
            this.navCtrl.navigateRoot('/login');
          }
        }
      ]
    });
    await alert.present();
  }
}
