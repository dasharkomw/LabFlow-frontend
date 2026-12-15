import { Component,inject,signal,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EchantillonService } from '../services/echantillon-service';
import { ActivatedRoute, Router } from '@angular/router';
import {EchantillonCreate} from '../models/echantillonCreate';


@Component({
  selector: 'app-echantillon-edit',
  imports: [FormsModule],
  templateUrl: './echantillon-edit.html',
  styleUrl: './echantillon-edit.css',
})
export class EchantillonEdit implements OnInit {
  private readonly echantillonService = inject(EchantillonService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  id = Number(this.route.snapshot.paramMap.get('id'));
  newEchantillon = signal<EchantillonCreate>({ dateEntree: '', client: { codeClient: 0 } });

  ngOnInit() {
      this.echantillonService.getById(this.id).subscribe((data) =>
      this.newEchantillon.set({dateEntree: data.dateEntree,client: {codeClient: data.codeClient}})
  );
  }
  update(){
    this.echantillonService.update(this.id,this.newEchantillon()).subscribe(()=>this.router.navigate(['echantillon']));
  }
}

