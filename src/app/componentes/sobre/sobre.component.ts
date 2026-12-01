import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface BlocoSobre {
  icone: string;
  titulo: string;
  texto: string;
}

interface Integrante {
  nome: string;
  papel: string;
}

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sobre.component.html',
  styleUrl: './sobre.component.css'
})
export class SobreComponent {
  abaAtiva: string = 'clientes';

  blocosSobre: BlocoSobre[] = [
    {
      icone: 'A',
      titulo: 'A XP Connect',
      texto: 'Somos uma plataforma que conecta pessoas a experiências sociais, culturais, gastronômicas e de lazer em Belo Horizonte. Nosso objetivo é aproximar o público de eventos e atividades que valorizam a cultura local, os espaços da cidade e a convivência.'
    },
    {
      icone: '◎',
      titulo: 'Nossa Missão',
      texto: 'Facilitar o acesso a experiências únicas e autênticas em BH, promovendo a economia criativa, a cultura regional e a interação direta entre exploradores e produtores locais.'
    },
    {
      icone: '👥',
      titulo: 'Nossa Equipe',
      texto: 'Projeto desenvolvido por estudantes do curso de Ciência da Computação da Universidade FUMEC para a disciplina de Desenvolvimento Web Front-End, ministrada pelo Prof. Dr. Air Rabelo.'
    }
  ];

  integrantes: Integrante[] = [
    { nome: 'João Victor de Oliveira Pinto', papel: 'Estrutura, Rotas, Login, Home e Sobre Nós' },
    { nome: 'Guilherme Alvim Gomes', papel: 'Catálogo de Experiências, Services e CRUD' },
    { nome: 'Guilherme Alcantara Jahel', papel: 'Cadastros de Usuários/Empresas e Documentação' }
  ];

  selecionarAba(aba: string) {
    this.abaAtiva = aba;
  }
}
