# 💉 Sistema de Gerenciamento de Vacinação

Este é um projeto frontend para um sistema de gerenciamento de cartões de vacinação, construído com React, Vite, e TypeScript. Ele permite que os usuários consultem cartões de vacina e que administradores gerenciem os dados do sistema.

## ✨ Funcionalidades

-   Consulta de cartões de vacina por pessoa.
-   Painel administrativo para gerenciamento de dados (CRUD).
-   Interface moderna e responsiva utilizando Tailwind CSS e Shadcn/ui.
-   Comunicação com a API backend para dados em tempo real.

## 🛠️ Tecnologias Utilizadas

-   **React 19**
-   **Vite**
-   **TypeScript**
-   **Tailwind CSS**
-   **SWR** para data fetching
-   **React Router DOM** para roteamento
-   **TanStack Table** para tabelas de dados
-   **Docker** & **Nginx** para deployment

## 🚀 Como Instalar e Executar

Siga um dos métodos abaixo para executar o projeto.

### 📦 Com Node.js (Desenvolvimento)

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd vacina-front
    ```

2.  **Instale as dependências:**
    ```bash
    yarn install
    ```

3.  **Execute o servidor de desenvolvimento:**
    ```bash
    yarn dev
    ```

    A aplicação estará disponível em `http://localhost:5173`.

### 🐳 Com Docker (Produção)

1.  **Certifique-se de ter o Docker e o Docker Compose instalados.**

2.  **Construa a imagem e inicie o container:**
    ```bash
    docker-compose up -d --build
    ```

    A aplicação estará disponível em `http://localhost:5173`.

## 🗺️ Rotas e Funcionamento

O projeto possui duas rotas principais:

### 🏠 Rota Principal (`/`)

Nesta página, o usuário pode buscar por uma pessoa cadastrada no sistema utilizando o nome ou o CPF.

-   **Busca de Pessoa**: Um formulário permite a pesquisa.
-   **Visualização de Cartões**: Após selecionar uma pessoa, seus cartões de vacina são exibidos em abas.
-   **Detalhes da Vacinação**: Cada cartão mostra as vacinas aplicadas e as datas correspondentes a cada dose.

### 🔐 Rota de Administração (`/admin`)

Esta é a área de gerenciamento de dados da aplicação. Ela é organizada em abas para cada tipo de entidade:

-   **Pessoas**: Permite adicionar e remover pessoas do sistema.
-   **Vacinas**: Permite adicionar e remover os tipos de vacinas disponíveis (ex: Coronavac, Pfizer).
-   **Cartões**: Permite criar e remover os tipos de cartões de vacina (ex: Adulto, Criança).
-   **Registrar Vacina**: Permite registrar a aplicação de uma vacina em uma pessoa, associando a um cartão e especificando a dose e a data. Os registros são exibidos em uma tabela com funcionalidades de ordenação e filtro.

## 🖼️ Screenshots

![Home](./.github/home.png)

![Admin](./.github/admin.png)
