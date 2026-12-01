import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Experiencia } from '../Experiencia';

@Injectable({
  providedIn: 'root'
})
export class ExperienciaService {
  urlAPI = 'http://localhost:3000/experiencias';
  private http = inject(HttpClient);

  getExperiencias(): Observable<Experiencia[]> {
    return this.http.get<Experiencia[]>(this.urlAPI);
  }

  getExperienciaById(id: string | number): Observable<Experiencia> {
    return this.http.get<Experiencia>(this.urlAPI + '/' + id);
  }

  // Pesquisa feita pelo próprio JSON-Server através da URL (query string):
  //   categoria=Cultura        -> categoria exatamente igual
  //   bairro:contains=centro   -> bairro que contém o texto (sem diferenciar maiúsculas)
  //   titulo:contains=tour     -> título que contém o texto
  pesquisarExperiencias(categoria: string, bairro: string, titulo: string): Observable<Experiencia[]> {
    let filtros = '';

    if (categoria !== '') {
      filtros = filtros + '&categoria=' + encodeURIComponent(categoria);
    }
    if (bairro.trim() !== '') {
      filtros = filtros + '&bairro:contains=' + encodeURIComponent(bairro.trim());
    }
    if (titulo.trim() !== '') {
      filtros = filtros + '&titulo:contains=' + encodeURIComponent(titulo.trim());
    }

    if (filtros === '') {
      return this.getExperiencias();
    }
    return this.http.get<Experiencia[]>(this.urlAPI + '?' + filtros.substring(1));
  }

  incluirExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.post<Experiencia>(this.urlAPI, experiencia);
  }

  alterarExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.put<Experiencia>(this.urlAPI + '/' + experiencia.id, experiencia);
  }

  excluirExperiencia(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.delete<Experiencia>(this.urlAPI + '/' + experiencia.id);
  }
}
