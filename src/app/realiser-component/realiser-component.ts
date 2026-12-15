import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Realiser} from '../models/realiser';
import { RealiserService } from '../services/realiser-service';
import { RealiserCreate } from '../models/realiserCreate';
import { Router, RouterLink } from '@angular/router';
import { EchantillonService } from '../services/echantillon-service';
import { TypeAnalyseService } from '../services/typeAnalyse-service';
import { Echantillon } from '../models/echantillon';
import { TypeAnalyse } from '../models/type-analyse';

@Component({
  selector: 'app-realiser-component',
  imports: [FormsModule, RouterLink],
  templateUrl: './realiser-component.html',
  styleUrl: './realiser-component.css',
})
export class RealiserComponent implements OnInit {
  realisers = signal<Realiser[]>([]);
  realiserService = inject(RealiserService);
  private readonly router = inject(Router);
  private readonly echantillonService = inject(EchantillonService);
  private readonly typeAnalyseService = inject(TypeAnalyseService);
  echantillons = signal<Echantillon[]>([]);
  typeAnalyses = signal<TypeAnalyse[]>([]);
  searchName = '';

  getAll() {
    this.realiserService.getAll().subscribe((data) => this.realisers.set(data));
  }
  ngOnInit() {
    this.getAll();
    this.echantillonService.getAll().subscribe((data) => this.echantillons.set(data));
    this.typeAnalyseService.getAll().subscribe((data) => this.typeAnalyses.set(data));
  }
  search(id: number) {
    this.realiserService.getById(id).subscribe((data) => console.log(data));
  }

  delete(id: number) {
    this.realiserService.delete(id).subscribe(() => this.getAll());
  }
  goToUpdate(id: number) {
    this.router.navigate(['realiser/edit/', id]);
  }

  getByClientName() {
    if (this.searchName.trim() === '') {
      this.getAll();
      return;
    }
    this.realiserService.getByClientName(this.searchName).subscribe((data) => this.realisers.set(data));
  }
}
