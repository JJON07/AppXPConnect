import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

interface CardAtalho {
  titulo: string;
  descricao: string;
  textoBotao: string;
  rota: string;
  corFundo: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  tituloPrincipal: string = 'Bem-vindo(a) à Xp Connect: conectando pessoas a experiências sociais e culturais em Belo Horizonte';
  subtitulo: string = 'Descubra, participe e divulgue atividades culturais, sociais e de lazer na cidade. A Xp Connect aproxima pessoas, eventos e organizadores, fortalecendo a vida cultural e a convivência em Belo Horizonte.';
  destaqueCaixa: string = 'Encontre experiências, cadastre seus interesses, divulgue eventos e explore Belo Horizonte de forma mais conectada.';

  atalhosPrincipais: CardAtalho[] = [
    {
      titulo: 'Explorar Experiências',
      descricao: 'Descubra atividades culturais, sociais, gastronômicas e de lazer em Belo Horizonte.',
      textoBotao: 'Explorar',
      rota: '/experiencias',
      corFundo: '#e6c8a8'
    },
    {
      titulo: 'Cadastro de Usuário',
      descricao: 'Crie seu perfil na plataforma e selecione seus interesses de lazer e cultura.',
      textoBotao: 'Cadastrar',
      rota: '/cadastro-usuario',
      corFundo: '#f4a68e'
    },
    {
      titulo: 'Cadastro de Empresa',
      descricao: 'Empresas ou organizadores locais podem cadastrar seus eventos e experiências.',
      textoBotao: 'Cadastrar Evento',
      rota: '/cadastro-empresa',
      corFundo: '#e6c8a8'
    }
  ];

  atalhosSecundarios: CardAtalho[] = [
    {
      titulo: 'Destaques em BH',
      descricao: 'Veja as vivências autênticas no Mercado Central, Pampulha, Santa Tereza e Feira Hippie.',
      textoBotao: 'Ver Catálogo',
      rota: '/experiencias',
      corFundo: '#f4a68e'
    },
    {
      titulo: 'Sobre Nós',
      descricao: 'Saiba mais sobre o projeto Xp Connect, nossa missão e a nossa equipe da FUMEC.',
      textoBotao: 'Saiba Mais',
      rota: '/sobre',
      corFundo: '#e6c8a8'
    }
  ];

  categoriasBH: string[] = ['Gastronomia', 'Cultura', 'Arte & Ofício', 'Lazer', 'História & Cidade'];

  constructor(private router: Router) {}

  navegarPara(rota: string) {
    this.router.navigate([rota]);
  }
}
