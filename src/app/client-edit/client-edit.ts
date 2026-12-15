import { Component, OnInit, inject , signal} from '@angular/core';
import {FormsModule} from '@angular/forms';

import {ClientService} from '../services/client-service';
import { ActivatedRoute, Router } from '@angular/router';
import {Client} from '../models/client';

@Component({
  selector: 'app-client-edit',
  imports: [FormsModule],
  templateUrl: './client-edit.html',
  styleUrl: './client-edit.css',
})
export class ClientEdit implements OnInit {
  private readonly clientService = inject(ClientService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  id = Number(this.route.snapshot.paramMap.get('id'));
  client = signal<Client>({} as Client);

  ngOnInit() {
    this.clientService.getById(this.id).subscribe((data) => this.client.set(data));
  }
  update() {
    this.clientService.update(this.id, this.client()).subscribe(() => this.router.navigate(['/']));
  }
}
