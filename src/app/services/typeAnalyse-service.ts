import {Injectable,inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {TypeAnalyse} from '../models/type-analyse';

@Injectable({ providedIn: 'root' })
export class TypeAnalyseService {
  private readonly url = 'http://localhost:8080/type-analyse';
  private readonly http = inject(HttpClient);

  getAll() {
    return this.http.get<TypeAnalyse[]>(this.url);
  }
  getById(id: number) {
    return this.http.get<TypeAnalyse>(`${this.url}/${id}`);
  }
  create(typeAnalyse: TypeAnalyse) {
    return this.http.post<TypeAnalyse>(this.url, typeAnalyse);
  }
  delete(id: number) {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
  update(id: number, typeAnalyse: TypeAnalyse) {
    return this.http.put<TypeAnalyse>(`${this.url}/${id}`, typeAnalyse);
  }
  getByTypeAnalyse(typeAnalyse: string) {
    return this.http.get<TypeAnalyse[]>(`${this.url}/search/${encodeURIComponent(typeAnalyse)}`);
  }
}

