import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RealiserService } from '../services/realiser-service';
import { EchantillonService } from '../services/echantillon-service';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { Echantillon } from '../models/echantillon';
import { TypeAnalyse } from '../models/type-analyse';
import { Router } from '@angular/router';
import { RealiserCreate } from '../models/realiserCreate';

@Component({
  selector: 'app-realiser-create',
  imports: [FormsModule],
  templateUrl: './realiser-create.html',
  styleUrl: './realiser-create.css',
})
export class RealiserCreatee {
  private readonly realiserService = inject(RealiserService);
  private readonly echantillonService = inject(EchantillonService);
  private readonly typeAnalyseService = inject(TypeAnalyseService);
  private readonly router = inject(Router);
  newRealiser: RealiserCreate = {
    dateRealisation: '',
    echantillon: { codeEchantillon: 0 },
    typeAnalyse: { refTypeAnalyse: 0 },
  };
  echantillons = signal<Echantillon[]>([]);
  typeAnalyses = signal<TypeAnalyse[]>([]);

  ngOnInit() {
    this.echantillonService.getAll().subscribe((data) => this.echantillons.set(data));
    this.typeAnalyseService.getAll().subscribe((data) => this.typeAnalyses.set(data));
  }
  create() {
      if (!this.newRealiser.dateRealisation
        || !this.newRealiser.echantillon.codeEchantillon
        || !this.newRealiser.typeAnalyse.refTypeAnalyse) return;
    this.realiserService
      .create(this.newRealiser)
      .subscribe(() => this.router.navigate(['realiser']));
  }
  cancel() {
    this.router.navigate(['realiser']);
  }
}
