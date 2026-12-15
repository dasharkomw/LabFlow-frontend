import { inject,Component, OnInit, signal} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClientService } from '../services/client-service';
import { Client } from '../models/client';

@Component({
  selector: 'app-client-component',
  imports: [FormsModule, RouterLink],
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent implements OnInit {
  private readonly clientService = inject(ClientService);
  clients = signal<Client[]>([]);

  searchId?: number;
  selected?: Client;
  newClient: Client = {} as Client;
  searchName="";
  private readonly router = inject(Router);

  getAll() {
    this.clientService.getAll().subscribe((data) => this.clients.set(data));
  }
  ngOnInit() {
    this.getAll();
  }
  search() {
    if (this.searchId)
      this.clientService.getById(this.searchId).subscribe((data) => {
        this.selected = data;
        console.log(data);
      });
  }

  delete(id: number) {
    this.clientService.delete(id).subscribe(() => this.getAll());
  }
  goToUpdate(id: number) {
    this.router.navigate(['/client/edit', id]);
  }

  getByName() {
    if (this.searchName.trim() === '') {
      this.getAll();
      return;
    }
    this.clientService.getByName(this.searchName).subscribe((data) => this.clients.set(data));
  }
}
