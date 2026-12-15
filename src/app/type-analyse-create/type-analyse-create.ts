import { Component, inject } from '@angular/core';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { Router } from '@angular/router';
import {TypeAnalyse } from '../models/type-analyse';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-type-analyse-create',
  imports: [FormsModule],
  templateUrl: './type-analyse-create.html',
  styleUrl: './type-analyse-create.css',
})
export class TypeAnalyseCreate {
  private readonly typeAnalyseService = inject(TypeAnalyseService);
  router = inject(Router);
  newTypeAnalyse : TypeAnalyse = {} as  TypeAnalyse;

  create() {
    if (!this.newTypeAnalyse.typeAnalyse) return;
    this.typeAnalyseService.create(this.newTypeAnalyse).subscribe(() => {
      this.router.navigate(['type-analyse']);
    });
  }
  cancel() {
    this.router.navigate(['type-analyse']);
  }

}
