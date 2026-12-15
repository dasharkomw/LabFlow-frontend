import {Component, inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Router} from '@angular/router';
import { ClientService } from '../../services/client-service';
import { Client } from '../../models/client';

@Component({
  selector: 'app-client-create',
  imports: [FormsModule],
  templateUrl: './client-create.html',
  styleUrl: './client-create.css',
})
export class ClientCreate {
  private readonly clientService = inject(ClientService);
  private readonly router = inject(Router);

  newClient: Client = {} as Client;

  create() {
    if (!this.newClient.name) return;
    this.clientService.create(this.newClient).subscribe(() => {
      this.router.navigate(['client']);
    });
  }
  cancel() {
    this.router.navigate(['client']);
  }
}
