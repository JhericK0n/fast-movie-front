![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-Frontend-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Axios](https://img.shields.io/badge/Axios-HTTP-orange)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![License](https://img.shields.io/badge/license-MIT-blue)

# Fast Movie Front 🎬

Frontend desenvolvido em **React + Vite** para consumo da API **Fast Movie API**.

O projeto permite cadastrar, listar e futuramente editar e remover filmes através de uma interface moderna integrada ao backend desenvolvido em **FastAPI**.

---

# 📋 Descrição do Projeto

O **Fast Movie Front** é uma aplicação frontend construída com React utilizando o Vite como bundler principal.

A aplicação consome a API REST da Fast Movie API e possui funcionalidades como:

- Listagem de filmes
- Cadastro de filmes
- Integração com API FastAPI
- Interface moderna e responsiva
- Consumo de API com Axios

---

# 🚀 Tecnologias Utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Axios](https://axios-http.com/)
- [JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [CSS3](https://developer.mozilla.org/pt-BR/docs/Web/CSS)

---

# 📦 Estrutura do Projeto

```text
.
├── public/
├── src/
│   ├── assets/
│   ├── pages/
│   │   └── Home/
│   │       └── index.jsx
│   │       └── style.css
│   ├── services/
│   │   └── api.js
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-look.jason
├── package.json
├── README.md
└── package-lock.json
```

---

# ▶️ Como Rodar o Projeto

## 1. Clonar o repositório

```bash
git clone https://github.com/JhericK0n/fast-movie-front.git
```

```bash
cd fast-movie-front
```

---

## 2. Instalar as dependências

```bash
npm install
```
```bash
npm install axios 
```
---

## 3. Rodar o projeto

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:5173
```

---

# 🔗 Integração com API

O frontend consome a API FastAPI através do Axios.

Exemplo de configuração:

```javascript
import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000"
});

export default api;
```

---

# 🛠️ Funcionalidades

| Funcionalidade | Status |
| --- | --- |
| Listar filmes | ✅ |
| Cadastrar filmes | ✅ |
| Atualizar filmes | 🚧 |
| Remover filmes | ✅ |
| Responsividade | 🚧 |

---

# 📚 Rotas Consumidas da API

| Método | Endpoint |
| --- | --- |
| GET | `/api/movies/` |
| POST | `/api/movies/` |
| PUT | `/api/movies/{id}` |
| PATCH | `/api/movies/{id}` |
| DELETE | `/api/movies/{id}` |

---

# 🔎 Exemplo de Consumo da API

```javascript
async function getMovies() {

    const response = await api.get('/api/movies/')

    console.log(response.data)

}
```

---

# 🎨 Interface

A interface foi construída utilizando:

- Flexbox
- Componentização React
- CSS modularizado
- Integração dinâmica com API

---

# ⚠️ Configuração de CORS no Backend

Para permitir a comunicação entre React e FastAPI, configure o CORS no backend:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

---

# 📌 Scripts Disponíveis

Rodar ambiente de desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Visualizar build:

```bash
npm run preview
```

---

# ✅ Status do Projeto

> 🚧 Em desenvolvimento — versão 0.1.0

---

# 👤 Autor

**Heric Pereira**

Desenvolvedor Front-End em aprendizado  
Estudante de Engenharia e Tecnologia

GitHub:
https://github.com/JhericK0n/

LinkedIn:
https://linkedin.com/in/heric-santos-7479851a2/