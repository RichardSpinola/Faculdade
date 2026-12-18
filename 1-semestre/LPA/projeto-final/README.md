# Projeto final de LPA — Simulador de Carrinho de Compras

**Disciplina:** Lógica de Programação e Algoritmos (LPA), 1º semestre de ADS, UCSAL  
**Tipo:** projeto final em dupla com [Arthur (@ArthurBigdedd)](https://github.com/ArthurBigdedd)  
**Linguagem:** Java (console, `Scanner`)

## Sobre o projeto

Carrinho de compras no terminal com um catálogo pré-carregado de 5 produtos (nome, preço e estoque). O usuário vê o catálogo, escolhe um produto, informa a quantidade e adiciona ao carrinho, que guarda tudo até a compra ser finalizada.

## Enunciado

_A adicionar._

## O que o trabalho pedia e como foi atendido

- **Estruturas de seleção:** menu com `switch` (Catálogo, Compra, Exibir carrinho, Editar compra, Finalizar compra).
- **Estrutura de repetição:** `do-while` mantém o programa rodando até a compra ser finalizada.
- **Vetores paralelos:** nomes, preços e estoques ficam em vetores separados, ligados pelo índice do produto.
- **Métodos:** exibir catálogo, adicionar ao carrinho, exibir carrinho e finalizar a compra com o total.

## Extras

- **Editar compra:** remove quantidades do carrinho e devolve ao estoque.
- **Cupom de desconto:** 20% sobre o total ao finalizar.
- **Limite de estoque:** o estoque muda conforme itens entram e saem do carrinho.

## Arquivos

| Arquivo | O que faz |
|---|---|
| `src/CarrinhoDeCompras_Equipe6.java` | Programa completo do carrinho |

## Como executar

```bash
cd src
javac -encoding UTF-8 CarrinhoDeCompras_Equipe6.java
java CarrinhoDeCompras_Equipe6
```

## Autores

- Richard Spinola ([@RichardSpinola](https://github.com/RichardSpinola))
- Arthur Bigdêdd ([@ArthurBigdedd](https://github.com/ArthurBigdedd))

O histórico de commits veio do repositório original `simulador-carrinho-compras-java`.
