import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Experiencia } from '../../../Experiencia';
import { ExperienciaService } from '../../../servicos/experiencia.service';

@Component({
  selector: 'app-cadastro-empresa',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastro-empresa.component.html',
  styleUrl: './cadastro-empresa.component.css'
})
export class CadastroEmpresaComponent {
  private experienciaService = inject(ExperienciaService);

  experiencia: Experiencia = {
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

  // Campos de contato adicionais. O serviço existente continua sendo reutilizado.
  emailContato = '';
  telefoneContato = '';
  endereco = '';
  linkImagem = '';
  imagemSelecionada = '';
  enviando = false;
  cadastrado = false;
  mensagemErro = '';

  // A foto é transformada em texto (Data URL) para ser salva no JSON Server.
  // Limite pequeno para manter o db.json leve no protótipo de aula.
  selecionarImagem(evento: Event) {
    const input = evento.target as HTMLInputElement;
    const arquivo = input.files && input.files[0];
    this.mensagemErro = '';
    if (!arquivo) { return; }
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(arquivo.type)) {
      this.mensagemErro = 'Selecione uma imagem PNG, JPG ou WebP.';
      input.value = '';
      return;
    }
    if (arquivo.size > 500000) {
      this.mensagemErro = 'A imagem deve ter até 500 KB para o protótipo.';
      input.value = '';
      return;
    }
    const leitor = new FileReader();
    leitor.onload = () => {
      this.imagemSelecionada = String(leitor.result);
    };
    leitor.readAsDataURL(arquivo);
  }

  cadastrarEvento(formulario: NgForm) {
    this.mensagemErro = '';
    if (formulario.invalid) {
      this.mensagemErro = 'Preencha todos os campos obrigatórios.';
      return;
    }
    if (this.experiencia.preco < 0) {
      this.mensagemErro = 'O preço não pode ser negativo.';
      return;
    }

    const novaExperiencia = {
      ...this.experiencia,
      titulo: this.experiencia.titulo.trim(),
      empresa: this.experiencia.empresa.trim(),
      bairro: this.experiencia.bairro.trim(),
      descricao: this.experiencia.descricao.trim(),
      imagem: this.imagemSelecionada || this.linkImagem.trim() || 'img/xp-mercado.svg',
      emailContato: this.emailContato.trim(),
      telefoneContato: this.telefoneContato.trim(),
      endereco: this.endereco.trim()
    };

    this.enviando = true;
    // O novo registro é salvo em /experiencias e pode ser listado pelo catálogo.
    this.experienciaService.incluirExperiencia(novaExperiencia).subscribe({
      next: () => {
        this.enviando = false;
        this.cadastrado = true;
      },
      error: () => {
        this.enviando = false;
        this.mensagemErro = 'Não foi possível salvar. Confira se o JSON Server está ligado na porta 3000.';
      }
    });
  }
}
