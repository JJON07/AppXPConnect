import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  public email: string = '';
  public password: string = '';
  public mensagemErro: string = '';

  constructor(private rota: Router) {}

  login() {
    if (this.email.trim() === '' || this.password.trim() === '') {
      this.mensagemErro = 'Digitação do E-mail e Senha é obrigatória!';
      alert(this.mensagemErro);
      return;
    }

    this.mensagemErro = '';
    this.rota.navigate(['/home']);
  }

  preencherDemo() {
    this.email = 'joao@xpconnect.com.br';
    this.password = '123';
    this.mensagemErro = '';
  }
}
