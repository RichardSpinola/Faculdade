# Projeto final de POO — Controle de Estoque

**Disciplina:** Programação Orientada a Objetos (POO), 2º semestre de ADS, UCSAL, Prof.ª Christianne Orrico Dalforno  
**Tipo:** projeto final em dupla com [Arthur (@ArthurBigdedd)](https://github.com/ArthurBigdedd)  
**Linguagem:** Java (console)

## Sobre o projeto

Sistema que controla o estoque de uma loja de roupas e acessórios. São 5 produtos: a cada venda o estoque é atualizado e, se ficar abaixo do mínimo, é reposto até o máximo. Usa herança, classe abstrata e polimorfismo, já que cada tipo de produto vende de um jeito.

## Enunciado

Resumo do enunciado (Prof.ª Christianne Orrico Dalforno, valor 4,0):

**Objetivo:** implementar em Java um sistema de controle de estoque de cinco produtos, que podem ser `Acessorio`, `RoupaTamanhoUnico` ou `RoupaPMG`.

**Classe abstrata `Peca`:**
- Construtor que recebe descrição, quantidade em estoque, estoque mínimo e estoque máximo.
- Método abstrato `venda`.
- Getters e setters necessários.
- Método `reposicaoEstoque`: se o estoque estiver abaixo do mínimo, iguala ao máximo; senão, não faz nada.

**Subclasses:**
- `Acessorio`: a venda lê pelo teclado a quantidade vendida e ajusta a quantidade.
- `RoupaTamanhoUnico`: a venda subtrai uma unidade.
- `RoupaPMG`: a venda pede o tamanho (P, M ou G) e subtrai uma unidade daquele tamanho; tem `reposicaoEstoque` próprio que repõe cada tamanho abaixo do mínimo.

**Aplicação:**
- Vetor de 5 itens com objetos dos três tipos.
- Menu repetido com o índice e a descrição de cada produto, mais a opção 5 para sair.
- Ao escolher um produto, chama `venda` e depois `reposicaoEstoque`, e mostra como ficou o estoque.
- Ao sair (opção 5), mostra o estoque de cada produto.
- Controle de exceções obrigatório.

**Regras:** equipes de até 5 pessoas; o programa é compilado e executado em sala diante da professora, com arguição dos integrantes; o código apresentado não deve ter comentários; não é aceito envio por e-mail.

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
