# UCSAL ADS

Repositório onde [Richard Spinola (@RichardSpinola)](https://github.com/RichardSpinola) e [Arthur Bigdêdd (@ArthurBigdedd)](https://github.com/ArthurBigdedd) guardam as atividades, exercícios e projetos de cada semestre do curso de **Análise e Desenvolvimento de Sistemas** na UCSAL. Muitos trabalhos foram feitos em dupla pelos dois, e cada um também tem uma pasta com as suas atividades individuais. O repositório fica na conta do Richard, mas é dos dois: ambos usam para guardar as atividades do semestre.

## Estrutura

Organização por **semestre > disciplina > tipo de trabalho**:

- `projeto-final/` — o projeto final da disciplina, com README explicando o trabalho
- `em-dupla/` — atividades feitas pelo Richard e pelo Arthur juntos
- `individual-richard/` e `individual-arthur/` — atividades individuais de cada um

```
1-semestre/
└── LPA/
    ├── projeto-final/          Simulador de Carrinho de Compras (dupla)
    ├── em-dupla/               3 atividades
    ├── individual-richard/     3 atividades
    └── individual-arthur/      2 atividades
2-semestre/
├── POO/projeto-final/          Controle de Estoque (dupla)
├── SO/projeto-final/           Simuladores de Sistemas Operacionais (dupla)
└── Front-end/
    ├── projeto-final/          Top 10 Distribuições Linux (dupla)
    └── individual-richard/     1 atividade (tela de login)
```

Índices: [1º semestre](1-semestre) · [2º semestre](2-semestre)

## Como executar

Os trabalhos em Java precisam de um JDK (17 ou mais recente). Cada README mostra o comando certo; na maioria, dentro da pasta `src/`:

```bash
javac -encoding UTF-8 *.java
java NomeDaClasse
```

Os trabalhos de Front-end abrem direto no navegador pelo `index.html`.

## Histórico

Os projetos finais e as atividades do Arthur vieram de repositórios separados e foram trazidos para cá com o histórico de commits completo, mantendo o autor e a data de cada commit.

## Créditos

Os trabalhos em dupla citam o Arthur no README de cada um, e os commits dele aparecem com o nome dele.
