import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EchantillonService } from '../services/echantillon-service';
import { EchantillonCreate } from '../models/echantillonCreate';
import { Router } from '@angular/router';
import { Client } from '../models/client';
import { ClientService } from '../services/client-service';


@Component({
  selector: 'app-echantillon-create',
  imports: [FormsModule],
  templateUrl: './echantillon-create.html',
  styleUrl: './echantillon-create.css',
})
export class EchantillonCreatee {
  private readonly echantillonService = inject(EchantillonService);
  private readonly clientService = inject(ClientService);
  clients = signal<Client[]>([]);

  router = inject(Router);
  newEchantillon = signal<EchantillonCreate>({ dateEntree: '', client: { codeClient: 0 } });

  ngOnInit(){
    this.clientService.getAll().subscribe(data => {
      this.clients.set(data);
    })
  }
  create() {
    if (!this.newEchantillon()) return;
    this.echantillonService.create(this.newEchantillon()).subscribe(() => {
      this.router.navigate(['echantillon']);
    });
  }
  cancel() {
    this.router.navigate(['echantillon']);
  }
}
