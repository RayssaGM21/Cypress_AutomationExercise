# Testes de API com Cypress

## Descrição

Este projeto tem como objetivo automatizar testes dos endpoints da [API pública do Automation Exercise](https://automationexercise.com/api_list) utilizando **Cypress**.
O foco está em validar **respostas corretas**, **códigos de status HTTP** e **mensagens de erro** retornadas pela API.

## Objetivos

* Realizar requisições HTTP com `cy.request()`.
* Validar os **status codes** (200, 400, 404, 405, 201, etc.).
* Verificar a **estrutura do JSON** retornado.
* Garantir que mensagens de sucesso e erro estejam de acordo com o esperado.

## Observação Importante

O código **comentado** dentro do arquivo `api_automationexercise.cy.js` representa os **testes reais** que **falham** devido a comportamentos incorretos da API.
Essas falhas acontecem porque:

* O **status code** retornado pela API não corresponde ao esperado (por exemplo, retorna 200 quando deveria ser 400 ou 404).
* O **formato da resposta** está incorreto — a API retorna uma **string** em vez de um **objeto JSON**.
* O **status code é retornado dentro do corpo da resposta**, e não como código HTTP.

Esses testes comentados foram mantidos propositalmente para demonstrar os **erros reais da API** e documentar o comportamento inconsistente dos endpoints.

## Cenários obrigatórios

| Endpoint             | Método | O que testar                                                          |
| -------------------- | ------ | --------------------------------------------------------------------- |
| `/api/productsList`  | GET    | Deve retornar lista de produtos e status 200                          |
| `/api/productsList`  | POST   | Deve retornar status 405 e mensagem de erro                           |
| `/api/brandsList`    | GET    | Deve retornar lista de marcas e status 200                            |
| `/api/searchProduct` | POST   | Buscar produto válido e validar resposta (status 200)                 |
| `/api/searchProduct` | POST   | Enviar sem parâmetro `search_product` e validar erro (status 400)     |
| `/api/verifyLogin`   | POST   | Validar login com dados válidos (status 200) e inválidos (status 404) |
| `/api/createAccount` | POST   | Criar novo usuário e validar mensagem de sucesso (status 201)         |
| `/api/deleteAccount` | DELETE | Excluir conta e validar mensagem de sucesso (status 200)              |

---

## Discentes

| Nome            | RA            |
| --------------- | ------------- |
| *Rayssa Gomides Marconato* | *2001130* |
