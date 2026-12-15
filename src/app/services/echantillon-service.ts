import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Echantillon } from '../models/echantillon';
import { EchantillonCreate } from '../models/echantillonCreate';
@Injectable({
  providedIn: 'root',
})
export class EchantillonService {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/echantillon';

  getAll() {
    return this.http.get<Echantillon[]>(this.url);
  }
  getById(id: number) {
    return this.http.get<Echantillon>(`${this.url}/${id}`);
  }
  create(echantillonCreate: EchantillonCreate) {
    return this.http.post<EchantillonCreate>(this.url, echantillonCreate);
  }
  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  update(id: number, echantillonCreate: EchantillonCreate) {
    return this.http.put<EchantillonCreate>(`${this.url}/${id}`, echantillonCreate);
  }
  getByClientName(name: string) {
    return this.http.get<Echantillon[]>(`${this.url}/search/${encodeURIComponent(name)}`);
  }
}
