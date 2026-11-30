# 🔐 Auth System — API

API REST de autenticação (cadastro, login e rotas protegidas) com Node.js, Express e JWT.

Front-end: [repositório do auth-sandbox-frontend](https://github.com/Victorornellas/auth-sandbox-frontend)

## 🛠️ Tecnologias

- Node.js
- Express
- MongoDB (Atlas) + Mongoose
- JWT (jsonwebtoken) + bcrypt

## 📍 Rotas

| Método | Rota             | Descrição                          | Protegida |
|--------|------------------|------------------------------------|-----------|
| POST   | `/auth/register` | Cadastra um novo usuário           | Não       |
| POST   | `/auth/login`    | Faz login e retorna um token (JWT) | Não       |
| GET    | `/auth/me`       | Retorna os dados do usuário logado | Sim 🔒    |

## 🚀 Como rodar localmente

```bash
git clone https://github.com/Victorornellas/auth-sandbox-backend.git
cd auth-sandbox-backend
npm install
npm start
```

### Variáveis de ambiente

Crie um arquivo `.env` na raiz com:

```dotenv
MONGODB_URI=sua_string_de_conexao_do_mongodb
JWT_SECRET=sua_chave_secreta
```