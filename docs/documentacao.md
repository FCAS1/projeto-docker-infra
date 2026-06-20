# Documentação do Projeto

## 1. Introdução

Este projeto apresenta uma infraestrutura moderna de aplicações baseada em containers Docker. A solução foi desenvolvida com o objetivo de simular um ambiente real contendo frontend, backend, banco de dados relacional, proxy reverso e análise de tráfego de rede.

## 2. Requisitos Atendidos

| Código | Requisito | Tecnologia Utilizada |
|---|---|---|
| R1 | API backend com cadastro e listagem de usuários | Node.js e Express |
| R2 | Banco de dados relacional em container | MySQL |
| R3 | Página web simples consumindo a API | HTML, CSS e JavaScript |
| R4 | Proxy reverso configurado | Nginx |
| R5 | Orquestração completa do ambiente | Docker Compose |
| R6 | Análise de tráfego da aplicação | Wireshark |
| R7 | Documentação da arquitetura desenvolvida | Documento final em PDF |

## 3. Arquitetura da Aplicação

A aplicação é composta por três serviços principais: Nginx, backend e MySQL. O Nginx atua como proxy reverso, recebendo as requisições do navegador pela porta 8080. As requisições para arquivos estáticos são respondidas pelo próprio Nginx, enquanto as requisições iniciadas com `/api` são encaminhadas para o container backend.

O backend, desenvolvido em Node.js com Express, disponibiliza endpoints para cadastro e listagem de usuários. Esses dados são armazenados em um banco MySQL executado em container próprio.

## 4. Fluxo de Funcionamento

1. O usuário acessa `http://localhost:8080` no navegador.
2. O Nginx entrega a página HTML, CSS e JavaScript.
3. O JavaScript realiza requisições HTTP para `/api/usuarios`.
4. O Nginx redireciona essas requisições para o backend.
5. O backend processa os dados e consulta ou grava informações no MySQL.
6. A resposta retorna para o frontend e é exibida ao usuário.

## 5. Serviços Docker

### MySQL

Responsável por armazenar os usuários cadastrados. O banco utilizado é `usuariosdb` e a tabela principal é `usuarios`.

### Backend

Serviço responsável pela API. Ele possui rotas para verificar a saúde da aplicação, listar usuários e cadastrar novos usuários.

### Nginx

Atua como servidor web e proxy reverso. A aplicação é acessada externamente pela porta `8080`.

## 6. Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | Verifica se a API está online |
| GET | `/api/usuarios` | Lista todos os usuários cadastrados |
| POST | `/api/usuarios` | Cadastra um novo usuário |

## 7. Análise de Tráfego com Wireshark

A análise de tráfego pode ser realizada acessando a aplicação no navegador e capturando os pacotes com o Wireshark. Os principais filtros utilizados são:

```text
http
```

```text
tcp.port == 8080
```

```text
tcp.port == 3000
```

Durante a análise, é possível observar requisições HTTP do tipo GET, utilizadas para carregar a página e listar usuários, e POST, utilizadas para cadastrar novos usuários.

## 8. Conclusão

O projeto permite compreender a integração entre diferentes componentes de uma infraestrutura moderna. Com ele, é possível praticar conceitos de containers, redes Docker, proxy reverso, persistência em banco de dados relacional e análise de tráfego de rede.
