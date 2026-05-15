# 💊 Farmácia Compartilhada

Plataforma de doação de medicamentos onde pessoas podem cadastrar remédios parados para que outras possam utilizá-los gratuitamente.
Projeto Final do Bloco 03 desenvolvido para o Bootcamp Generation Brasil 

## 🚀 Tecnologias

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [React Router DOM](https://reactrouter.com/)
- [Axios](https://axios-http.com/)

## 📁 Estrutura do projeto

```
src/
├── models/
│   ├── Categoria.ts
│   └── Produto.ts
├── services/
│   └── Service.ts
├── pages/
│   ├── Home.tsx
│   ├── ListaCategorias.tsx
│   └── ListaProdutos.tsx
└── components/
    ├── navbar/
    │   └── Navbar.tsx
    ├── footer/
    │   └── Footer.tsx
    ├── categorias/
    │   ├── CardCategoria.tsx
    │   ├── FormCategoria.tsx
    │   └── DeleteCategoria.tsx
    └── produtos/
        ├── CardProduto.tsx
        ├── FormProduto.tsx
        └── DeleteProduto.tsx
```

## 🔗 Backend

A aplicação consome uma API REST hospedada em:

```
https://farmacia-a6n2.onrender.com
```

Documentação disponível em `/swagger`.

### Endpoints utilizados

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/categorias` | Listar todas as categorias |
| POST | `/categorias` | Cadastrar categoria |
| PUT | `/categorias` | Atualizar categoria |
| DELETE | `/categorias/:id` | Deletar categoria |
| GET | `/produtos` | Listar todos os produtos |
| POST | `/produtos` | Cadastrar produto |
| PUT | `/produtos` | Atualizar produto |
| DELETE | `/produtos/:id` | Deletar produto |

## 📌 Rotas do frontend

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/categorias` | Listar categorias |
| `/categorias/nova` | Cadastrar categoria |
| `/categorias/editar/:id` | Editar categoria |
| `/categorias/deletar/:id` | Deletar categoria |
| `/produtos` | Listar todos os produtos |
| `/produtos?categoria=:id` | Listar produtos por categoria |
| `/produtos/novo?categoria=:id` | Cadastrar produto em uma categoria |
| `/produtos/editar/:id` | Editar produto |
| `/produtos/deletar/:id` | Deletar produto |

## ▶️ Como rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

## 💡 Funcionalidades

- Listagem de categorias de medicamentos
- Cadastro, edição e remoção de categorias
- Listagem de produtos por categoria
- Cadastro, edição e remoção de produtos
- Filtro de produtos por categoria via URL
- Navegação entre páginas com React Router DOM
