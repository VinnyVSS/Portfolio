import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre',
  standalone: false,
  templateUrl: './sobre.component.html',
  styleUrl: './sobre.component.scss',
})
export class SobreComponent {

  readonly statBadges = [
    { label: 'Stack', value: 'Full', delay: 650 },
    { label: 'Infra', value: 'Redes', delay: 720 },
    { label: 'Back-end', value: 'Java', delay: 790 },
    { label: 'Front-end', value: 'Angular', delay: 860 },
  ];

  readonly classes = [
    { label: 'Infra Engineer', tone: 'red' },
    { label: 'Backend Developer', tone: 'blue' },
    { label: 'Frontend Developer', tone: 'red' },
    { label: 'Problem Solver', tone: 'blue' },
  ];

  readonly skills = [
    {
      icon: 'network',
      title: 'Redes & Switches',
      description: 'Configuracao e manutencao de infraestrutura de rede em ambientes corporativos.',
      delay: 200,
    },
    {
      icon: 'server',
      title: 'Suporte a Sistemas',
      description: 'Troubleshooting e suporte nivel 2 com foco em disponibilidade e SLA.',
      delay: 300,
    },
    {
      icon: 'code',
      title: 'Angular',
      description: 'Interfaces reativas e componentizadas com TypeScript e RxJS.',
      delay: 400,
    },
    {
      icon: 'cpu',
      title: 'Java & Spring Boot',
      description: 'APIs REST robustas, microsservicos e arquitetura limpa.',
      delay: 500,
    },
    {
      icon: 'shield',
      title: 'Seguranca',
      description: 'Boas praticas de seguranca em redes e aplicacoes web.',
      delay: 600,
    },
    {
      icon: 'terminal',
      title: 'DevOps',
      description: 'CI/CD, containers e automacao de deploys.',
      delay: 700,
    },
  ];
}
