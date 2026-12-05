# SIA — Clínica Vet Modelo

Dashboard interativo desenvolvido como demonstração das propostas de melhoria para a gestão de uma clínica veterinária.

O projeto apresenta uma interface moderna e responsiva para acompanhar orçamentos, consultas e vacinação, além de disponibilizar um relatório completo da solução proposta.

> Este é um protótipo com dados fictícios. Todas as informações são armazenadas localmente no navegador e podem ser redefinidas a qualquer momento.

## Funcionalidades

- **Visão geral:** indicadores principais e gráficos de desempenho.
- **Agenda do dia:** visualização das atividades e consultas previstas.
- **Recuperação de orçamentos:** acompanhamento de propostas enviadas, lembretes e conversão.
- **Confirmação de consultas:** gerenciamento de confirmações, reagendamentos e cancelamentos.
- **Painel vacinal:** controle de vacinas próximas do vencimento e atrasadas.
- **Dados persistentes:** alterações salvas no `localStorage` do navegador.
- **Responsividade:** interface adaptada para desktop e dispositivos móveis.
- **Relatórios:** versão web e versão preparada para impressão em PDF.

## Demonstração

Abra o arquivo `index.html` em um navegador para acessar o dashboard.

Os relatórios estão disponíveis em:

- `relatorio.html` — relatório completo da proposta.
- `relatorio-pdf.html` — versão otimizada para impressão ou exportação em PDF.

## Executando localmente

Como o projeto não possui dependências ou processo de compilação, basta abrir o `index.html`. Para uma execução semelhante à de um servidor web, utilize a extensão Live Server no VS Code ou execute:

```powershell
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Estrutura do projeto

```text
sia-vet-modelo/
├── index.html
├── relatorio.html
├── relatorio-pdf.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Chart.js
- Lucide Icons
- LocalStorage

## Observações

- Os tutores, pets, contatos e valores apresentados são fictícios.
- Os lembretes e integrações são simulações demonstrativas.
- O botão de reinicialização disponível no painel restaura os dados originais da demonstração.
