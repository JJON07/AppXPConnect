import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Usuario } from '../../../Usuario';
import { UsuarioService } from '../../../servicos/usuario.service';

@Component({
  selector: 'app-usuarios-dados',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './usuarios-dados.component.html',
  styleUrl: './usuarios-dados.component.css'
})
export class UsuariosDadosComponent {
  private usuarioService = inject(UsuarioService);

  usuario: Usuario = {
    nome: '',
    email: '',
    telefone: '',
    senha: '',
    interesses: ''
  };
  confirmarSenha = '';

  // A interface Usuario do projeto usa uma string para armazenar interesses.
  opcoesInteresse = ['Cultura', 'Gastronomia', 'Música', 'Esportes', 'Lazer', 'Turismo'];
  interessesSelecionados: string[] = [];

  enviando = false;
  cadastrado = false;
  mensagemErro = '';

  marcarInteresse(interesse: string, evento: Event) {
    const marcado = (evento.target as HTMLInputElement).checked;
    if (marcado && !this.interessesSelecionados.includes(interesse)) {
      this.interessesSelecionados.push(interesse);
    } else if (!marcado) {
      this.interessesSelecionados = this.interessesSelecionados.filter(item => item !== interesse);
    }
  }

  cadastrarUsuario(formulario: NgForm) {
    this.mensagemErro = '';
    if (formulario.invalid) {
      this.mensagemErro = 'Confira os campos obrigatórios antes de continuar.';
      return;
    }
    if (this.usuario.nome.trim().length < 3) {
      this.mensagemErro = 'Informe seu nome completo.';
      return;
    }
    if (this.usuario.senha.length < 6) {
      this.mensagemErro = 'A senha deve ter pelo menos 6 caracteres.';
      return;
    }
    if (this.usuario.senha !== this.confirmarSenha) {
      this.mensagemErro = 'As senhas digitadas não conferem.';
      return;
    }
    if (this.interessesSelecionados.length === 0) {
      this.mensagemErro = 'Selecione pelo menos um interesse.';
      return;
    }

    const novoUsuario: Usuario = {
      nome: this.usuario.nome.trim(),
      email: this.usuario.email.trim().toLowerCase(),
      telefone: this.usuario.telefone.trim(),
      senha: this.usuario.senha,
      interesses: this.interessesSelecionados.join(', ')
    };

    this.enviando = true;
    // Projeto acadêmico: o JSON Server não oferece autenticação segura.
    // Use apenas dados e senhas fictícios ao demonstrar o cadastro.
    this.usuarioService.incluirUsuario(novoUsuario).subscribe({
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
