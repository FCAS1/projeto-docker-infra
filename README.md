# Projeto Docker: API, MySQL, Frontend, Nginx e Wireshark

## Objetivo

Desenvolver uma pequena infraestrutura moderna de aplicações utilizando containers Docker, banco de dados relacional, proxy reverso e análise de tráfego de rede.

## Tecnologias

- Node.js
- Express
- MySQL
- HTML, CSS e JavaScript
- Nginx
- Docker Compose
- Wireshark

## Como executar

1. Acesse a pasta do projeto:

```bash
cd projeto-docker-infra
```

2. Suba os containers:

```bash
docker compose up --build
```

3. Acesse no navegador:

```text
http://localhost:8080
```

## Endpoints da API

### Verificar status da API

```http
GET /api/health
```

### Listar usuários

```http
GET /api/usuarios
```

### Cadastrar usuário

```http
POST /api/usuarios
Content-Type: application/json

{
  "nome": "Maria Silva",
  "email": "maria@email.com"
}
```

## Análise com Wireshark

1. Abra o Wireshark.
2. Selecione a interface de rede usada pelo Docker ou a interface local.
3. Utilize filtros como:

```text
http
```

```text
tcp.port == 8080
```

```text
tcp.port == 3000
```

4. Acesse `http://localhost:8080` e realize cadastros/listagens.
5. Observe as requisições HTTP GET e POST, códigos de resposta e comunicação entre navegador, Nginx e backend.

## Arquitetura

```text
Navegador
   |
   | HTTP :8080
   v
Nginx Proxy Reverso
   |-------------------> Frontend HTML/CSS/JS
   |
   | /api
   v
Backend Node.js
   |
   | SQL
   v
MySQL
```

## Encerrar ambiente

```bash
docker compose down
```

Para remover também os dados do banco:

```bash
docker compose down -v
```
