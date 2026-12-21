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

## O que o trabalho pedia

Um relatório técnico sobre memória e sincronismo de processos, junto com três programas em Java: P1 mede o efeito da cache, P2 mostra condição de corrida e deadlock e depois a versão corrigida, e P3 simula partições, paginação e substituição de páginas (FIFO, LRU e Ótimo). Tudo foi demonstrado ao vivo na apresentação.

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
