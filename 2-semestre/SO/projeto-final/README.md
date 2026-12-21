# Projeto final de SO — Simuladores de Sistemas Operacionais

**Disciplina:** Sistemas Operacionais (SO), 2º semestre de ADS, UCSAL, Prof. Adelito Tosta Inacio da Silva  
**Tipo:** projeto final em dupla com [Arthur (@ArthurBigdedd)](https://github.com/ArthurBigdedd)  
**Linguagem:** Java (console)

## Sobre o projeto

Códigos em Java feitos para o relatório técnico do projeto final. O trabalho tem três partes, cada uma num pacote:

| Parte | Pacote | O que faz |
|---|---|---|
| P1 | `p1` | Experimento que compara o tempo de acesso a uma matriz linha a linha e coluna a coluna, em três tamanhos |
| P2 | `p2` | Jantar dos filósofos: cenário com condição de corrida, cenário com deadlock e watchdog, e a versão corrigida com mutex e semáforo |
| P3, etapa 1 | `p3.etapa1` | Simulador de partições de memória com First Fit, Best Fit e Worst Fit |
| P3, etapa 2 | `p3.etapa2` | Simulador de paginação: aloca e libera processos, mostra a tabela de páginas e traduz endereço virtual para físico |
| P3, etapa 3 | `p3.etapa3` | Substituição de páginas comparando FIFO, LRU e Ótimo |

## Enunciado

Resumo do enunciado do Trabalho Teórico-Prático de Sistemas Operacionais (grupos de 2 alunos, Java, prazo 23/11/2026). O objetivo é explicar e demonstrar, com código próprio, como o S.O. gerencia a memória e coordena processos concorrentes sem inconsistências nem travamentos.

**Parte 1 — Relatório técnico (PDF):** questões sobre hierarquia de memória e localidade, alocação contígua e fragmentação (First-Fit, Best-Fit e Worst-Fit), região crítica, semáforos, mutex e monitores, condição de corrida, starvation e inversão de prioridade, deadlock e as condições de Coffman, prevenção, evitação (Algoritmo do Banqueiro), detecção e recuperação, memória principal e secundária, partições, swapping, paginação e tradução de endereços, memória virtual, page fault e os algoritmos FIFO, LRU e Ótimo.

**Parte 2 — Implementação prática:**
- **P1 — Hierarquia de memória:** somar uma matriz grande linha a linha e coluna a coluna, medir o tempo (média de pelo menos 5 repetições) em pelo menos três tamanhos e montar uma tabela ou gráfico de tempo × tamanho.
- **P2 — Sincronismo e deadlock** (Filósofos Comilões ou Produtor/Consumidor): um cenário com falha que mostre uma condição de corrida com o valor esperado e o obtido, e um deadlock mostrando quem segura e quem espera cada recurso (com watchdog recomendado); e um cenário corrigido com mutex e/ou semáforo, uma estratégia de deadlock justificada pelas condições de Coffman, execução longa sem travar, estatísticas periódicas e sem starvation. Bônus: Algoritmo do Banqueiro.
- **P3 — Simulador de memória paginada:**
  - Etapa 1: partições variáveis com First-Fit, Best-Fit e Worst-Fit, mapa da memória a cada operação e aviso de fragmentação externa.
  - Etapa 2: tabela de páginas por processo (frame, bit de validade e dirty bit), mapa de frames, tradução de endereço virtual em físico e a mesma sequência da etapa 1 sem fragmentação externa.
  - Etapa 3: page faults com substituição FIFO e LRU (Ótimo ou Relógio como bônus), swap-in e swap-out, frames passo a passo, totais de acessos, faults, taxa de faults e swap-outs, e teste com 3 e 4 frames para discutir a anomalia de Belady.

**Entrega e apresentação:** relatório em PDF, código em repositório Git ou .zip com README, e demonstração ao vivo de 10 a 15 minutos (P2 travando e depois corrigido; P3 com uma sequência escolhida pelo professor). Uso de IA só se declarado no relatório.

**Avaliação:** relatório 30%, P1 10%, P2 falha 15%, P2 correção 20%, P3 20%, apresentação 5%, e até 10% de bônus.

## Como executar

Na pasta do projeto, compile tudo e rode o `App` da parte desejada:

```bash
javac -encoding UTF-8 -d out $(find src -name "*.java")
java -cp out p1.App
java -cp out p2.App
java -cp out p3.etapa1.App
java -cp out p3.etapa2.App
java -cp out p3.etapa3.App
```

## Autores

- Richard Spinola ([@RichardSpinola](https://github.com/RichardSpinola))
- Arthur Bigdêdd ([@ArthurBigdedd](https://github.com/ArthurBigdedd))

O histórico de commits veio do repositório original `ProjetoFinalSO`.
