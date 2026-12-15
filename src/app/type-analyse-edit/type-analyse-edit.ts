import { Component, inject, OnInit, signal} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { sign } from 'node:crypto';
import { TypeAnalyse } from '../models/type-analyse';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-type-analyse-edit',
  imports: [FormsModule],
  templateUrl: './type-analyse-edit.html',
  styleUrl: './type-analyse-edit.css',
})
export class TypeAnalyseEdit implements OnInit {
  typeAnalyse = signal<TypeAnalyse>({}as TypeAnalyse);
  typeAnalyseService = inject(TypeAnalyseService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  id = Number(this.activatedRoute.snapshot.paramMap.get('id'));

  ngOnInit() {
    this.typeAnalyseService.getById(this.id).subscribe(data => this.typeAnalyse.set(data));
  }
  update(){
    this.typeAnalyseService.update(this.id, this.typeAnalyse()).subscribe(()=>{
      this.typeAnalyse.set({} as TypeAnalyse);
      this.router.navigate(['type-analyse']);
    })
  }
}
