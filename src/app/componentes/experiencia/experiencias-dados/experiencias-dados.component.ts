import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';

@Component({
  selector: 'app-experiencias-dados',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './experiencias-dados.component.html',
  styleUrl: './experiencias-dados.component.css'
})
export class ExperienciasDadosComponent implements OnInit {
  experiencia: Experiencia = this.experienciaVazia();
  tipoOperacao: string = 'ALTERAR';

  // Listas usadas nos <select> e nas regras de validação do formulário
  categorias: string[] = ['Gastronomia', 'Cultura', 'Lazer'];
  padraoHorario: string = '^([01][0-9]|2[0-3]):[0-5][0-9]$';
  padraoImagem: string = '^https?://.+';

  private experienciaService = inject(ExperienciaService);
  private cdr = inject(ChangeDetectorRef);

  constructor(private activatedRoute: ActivatedRoute, private rota: Router) {}

  ngOnInit(): void {
    const id = this.activatedRoute.snapshot.params['id'];
    if (id) {
      this.experienciaService.getExperienciaById(id).subscribe((dado) => {
        this.experiencia = dado;
        this.cdr.detectChanges();
      });
    }
  }

  experienciaVazia(): Experiencia {
    return {
      titulo: '',
      categoria: '',
      bairro: '',
      descricao: '',
      data: '',
      horario: '',
      preco: 0,
      imagem: '',
      empresa: ''
    };
  }

  // Limpa o formulário inteiro e passa para o modo de inclusão
  novaExperiencia(form: NgForm) {
    form.resetForm();
    this.experiencia = this.experienciaVazia();
    this.tipoOperacao = 'INCLUIR';
  }

  submit(form: NgForm) {
    // Regra de segurança: não envia para a API se algum campo estiver inválido
    if (form.invalid) {
      form.control.markAllAsTouched();
      alert('Existem campos obrigatórios não preenchidos ou preenchidos de forma errada!');
      return;
    }

    if (this.tipoOperacao === 'INCLUIR') {
      const novaExp = { ...this.experiencia };
      delete novaExp.id;
      this.experienciaService.incluirExperiencia(novaExp).subscribe(() => {
        this.tipoOperacao = 'ALTERAR';
        alert('Nova experiência salva com sucesso!');
        this.rota.navigate(['/experiencias']);
      });
    } else {
      this.experienciaService.alterarExperiencia(this.experiencia).subscribe(() => {
        alert('Dados alterados com sucesso!');
        this.rota.navigate(['/experiencias']);
      });
    }
  }

  abrirModal() {
    const modalDiv = document.getElementById('myModal');
    if (modalDiv != null) {
      modalDiv.style.display = 'block';
    }
  }

  fecharModal() {
    const modalDiv = document.getElementById('myModal');
    if (modalDiv != null) {
      modalDiv.style.display = 'none';
    }
  }

  excluirExperiencia() {
    this.fecharModal();
    this.experienciaService.excluirExperiencia(this.experiencia).subscribe(() => {
      alert('Experiência excluída!');
      this.rota.navigate(['/experiencias']);
    });
  }
}
