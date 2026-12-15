import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RealiserService } from '../services/realiser-service';
import {RealiserCreate} from '../models/realiserCreate';
import { ActivatedRoute, Router } from '@angular/router';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { EchantillonService } from '../services/echantillon-service';
import { TypeAnalyse } from '../models/type-analyse';
import { Echantillon } from '../models/echantillon';

@Component({
  selector: 'app-realiser-edit',
  imports: [FormsModule],
  templateUrl: './realiser-edit.html',
  styleUrl: './realiser-edit.css',
})
export class RealiserEdit {
  private readonly realiserService = inject(RealiserService);
  private readonly typeAnalyseService = inject(TypeAnalyseService);
  private readonly echantillonService = inject(EchantillonService);
  typeAnalyses = signal<TypeAnalyse[]>([]);
  echantillons = signal<Echantillon[]>([]);
  newRealiser = signal<RealiserCreate>({
    dateRealisation: '',
    echantillon: { codeEchantillon: 0 },
    typeAnalyse: { refTypeAnalyse: 0 },
  });
  router = inject(Router);
  route = inject(ActivatedRoute);
  id = Number(this.route.snapshot.paramMap.get('id'));
  ngOnInit(){
    this.realiserService
      .getById(this.id)
      .subscribe((data) =>
        this.newRealiser.set({
          dateRealisation: data.dateRealisation,
          echantillon: { codeEchantillon: data.codeEchantillon },
          typeAnalyse: { refTypeAnalyse: data.refTypeAnalyse },
        }),
      );
    this.echantillonService.getAll().subscribe(data=>this.echantillons.set(data));
    this.typeAnalyseService.getAll().subscribe(data=>this.typeAnalyses.set(data));
  }
  update() {
    this.realiserService
      .update(this.id, this.newRealiser())
      .subscribe(() => this.router.navigate(['realiser']));
  }
}
