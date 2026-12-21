# Projeto final de POO — Controle de Estoque

**Disciplina:** Programação Orientada a Objetos (POO), 2º semestre de ADS, UCSAL, Prof.ª Christianne Orrico Dalforno  
**Tipo:** projeto final em dupla com [Arthur (@ArthurBigdedd)](https://github.com/ArthurBigdedd)  
**Linguagem:** Java (console)

## Sobre o projeto

Sistema que controla o estoque de uma loja de roupas e acessórios. São 5 produtos: a cada venda o estoque é atualizado e, se ficar abaixo do mínimo, é reposto até o máximo. Usa herança, classe abstrata e polimorfismo, já que cada tipo de produto vende de um jeito.

## O que o trabalho pedia

Um sistema de controle de estoque em Java com a classe abstrata `Peca` e as subclasses `Acessorio`, `RoupaTamanhoUnico` e `RoupaPMG`, cada uma com o seu jeito de vender e repor estoque. A aplicação tem um vetor de 5 produtos, um menu de vendas e controle de exceções, e foi compilada e apresentada em sala.

## Classes

| Classe | O que faz |
| --- | --- |
| `Peca` | Classe abstrata com descrição, quantidade, estoque mínimo e máximo, e a reposição de estoque |
| `Acessorio` | A venda pede a quantidade vendida |
| `RoupaTamanhoUnico` | Cada venda tira 1 unidade |
| `RoupaPMG` | A venda pede o tamanho (P, M ou G) e tira 1 unidade daquele tamanho |
| `App` | Menu de vendas, tratamento de entradas inválidas e estoque final ao sair |

## Como executar

```bash
javac -encoding UTF-8 -d out src/*.java
java -cp out App
```

## Autores

- Richard Spinola ([@RichardSpinola](https://github.com/RichardSpinola))
- Arthur Bigdêdd ([@ArthurBigdedd](https://github.com/ArthurBigdedd))

O histórico de commits veio do repositório original `ProjetoFinalPoo`.
