import {inject} from '@angular/core';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Realiser } from '../models/realiser';
import {RealiserCreate} from '../models/realiserCreate';
@Injectable({
  providedIn: 'root',
})
export class RealiserService {
  private readonly url = 'http://localhost:8080/realiser';
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<Realiser[]>(this.url);
  }
  getById(id: number) {
    return this.http.get<Realiser>(`${this.url}/${id}`);
  }
  create(realiserCreate: RealiserCreate) {
    return this.http.post<RealiserCreate>(this.url, realiserCreate);
  }
  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  update(id: number, realiserCreate: RealiserCreate) {
    return this.http.put<RealiserCreate>(`${this.url}/${id}`, realiserCreate);
  }
  getByClientName(name: string) {
    return this.http.get<Realiser[]>(`${this.url}/search/${encodeURIComponent(name)}`);
  }
}
