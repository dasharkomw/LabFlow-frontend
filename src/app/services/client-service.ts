import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Client} from '../models/client';
@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private readonly url = 'http://localhost:8080/client';
  private readonly http = inject(HttpClient);
  getAll() {
    return this.http.get<Client[]>(this.url);
  }
  getById(id: number) {
    return this.http.get<Client>(`${this.url}/${id}`);
  }
  create(client: Client) {
    return this.http.post<Client>(this.url, client);
  }
  update(id: number, client: Client) {
    return this.http.put<Client>(`${this.url}/${id}`, client);
  }
  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  getByName(name: string) {
    return this.http.get<Client[]>(`${this.url}/search/${encodeURIComponent(name)}`);
  }
}
