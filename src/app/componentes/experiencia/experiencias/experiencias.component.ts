import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';
import { ExperienciasItemComponent } from '../experiencias-item/experiencias-item.component';

@Component({
  selector: 'app-experiencias',
  standalone: true,
  imports: [ExperienciasItemComponent, FormsModule],
  templateUrl: './experiencias.component.html',
  styleUrl: './experiencias.component.css'
})
export class ExperienciasComponent implements OnInit {
  experiencias: Experiencia[] = [];

  // Campos da barra de pesquisa (ligados com [(ngModel)])
  categorias: string[] = ['Gastronomia', 'Cultura', 'Lazer'];
  filtroCategoria: string = '';
  filtroBairro: string = '';
  filtroTitulo: string = '';
  pesquisaAtiva: boolean = false;
  carregando: boolean = true;

  private experienciaService = inject(ExperienciaService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.experienciaService.getExperiencias().subscribe((dado) => {
      this.experiencias = dado;
      this.carregando = false;
      this.cdr.detectChanges();
      console.log(this.experiencias);
    });
  }

  pesquisar() {
    this.experienciaService
      .pesquisarExperiencias(this.filtroCategoria, this.filtroBairro, this.filtroTitulo)
      .subscribe((dado) => {
        this.experiencias = dado;
        this.pesquisaAtiva = this.filtroCategoria !== '' || this.filtroBairro.trim() !== '' || this.filtroTitulo.trim() !== '';
        this.cdr.detectChanges();
      });
  }

  // Botões de categoria rápidos (Todas / Gastronomia / Cultura / Lazer)
  selecionarCategoria(categoria: string) {
    this.filtroCategoria = categoria;
    this.pesquisar();
  }

  limparFiltros() {
    this.filtroCategoria = '';
    this.filtroBairro = '';
    this.filtroTitulo = '';
    this.pesquisar();
  }
}
