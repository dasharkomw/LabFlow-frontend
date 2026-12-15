import { Component,OnInit,inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { TypeAnalyse } from '../models/type-analyse';

@Component({
  selector: 'app-type-analyse-component',
  imports: [FormsModule, RouterLink],
  templateUrl: './type-analyse-component.html',
  styleUrl: './type-analyse-component.css',
})
export class TypeAnalyseComponent implements OnInit {
  private readonly typeAnalyseService = inject(TypeAnalyseService);
  typeAnalyses = signal<TypeAnalyse[]>([]);
  selected = signal<TypeAnalyse>({} as TypeAnalyse);
  newTypeAnalyse = signal<TypeAnalyse>({} as TypeAnalyse);
  router = inject(Router);
  searchTypeAnalyse = '';

  getAll() {
    this.typeAnalyseService.getAll().subscribe((data) => this.typeAnalyses.set(data));
  }
  ngOnInit() {
    this.getAll();
  }
  search(id: number) {
    this.typeAnalyseService.getById(id).subscribe((data) => {
      console.log(data);
    });
  }
  create() {
    if (!this.newTypeAnalyse()) return;
    this.typeAnalyseService.create(this.newTypeAnalyse()).subscribe(() => {
      this.newTypeAnalyse.set({} as TypeAnalyse);
      this.getAll();
    });
  }
  delete(id: number) {
    this.typeAnalyseService.delete(id).subscribe(() => this.getAll());
  }
  goToUpdate(id: number) {
    this.router.navigate(['type-analyse/edit/', id]);
  }

  getByTypeAnalyse() {
    if (this.searchTypeAnalyse.trim() === '') {
      this.getAll();
      return;
    }
    this.typeAnalyseService
      .getByTypeAnalyse(this.searchTypeAnalyse)
      .subscribe((data) => this.typeAnalyses.set(data));
  }
}
