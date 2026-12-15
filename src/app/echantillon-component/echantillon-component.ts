import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {EchantillonService} from '../services/echantillon-service';
import {Echantillon} from '../models/echantillon'


import { ClientService } from '../services/client-service';
import {Client} from '../models/client'
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-echantillon-component',
  imports: [FormsModule, RouterLink],
  templateUrl: './echantillon-component.html',
  styleUrl: './echantillon-component.css',
})
export class EchantillonComponent implements OnInit {
  private readonly echantillonService = inject(EchantillonService);
  echantillons = signal<Echantillon[]>([]);

  private readonly clientService = inject(ClientService);
  clients = signal<Client[]>([]);

  private router = inject(Router);

  searchName = '';

  getAll() {
    this.echantillonService.getAll().subscribe((data) => this.echantillons.set(data));
  }

  ngOnInit() {
    this.getAll();
    this.clientService.getAll().subscribe((data) => this.clients.set(data));
  }
  search(id: number) {
    this.echantillonService.getById(id).subscribe((data) => console.log(data));
  }

  delete(id: number) {
    this.echantillonService.delete(id).subscribe(() => this.getAll());
  }

  goToUpdate(id: number) {
    this.router.navigate(['echantillon/edit', id]);
  }

  getByClientName() {
    if (this.searchName.trim() === '') {
      this.getAll();
      return;
    }
    this.echantillonService
      .getByClientName(this.searchName)
      .subscribe((data) => this.echantillons.set(data));
  }
}
