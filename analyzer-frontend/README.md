# Data Analyzer AI (MVP v1.0)

![Status do Projeto: Em Desenvolvimento](https://img.shields.io/badge/status-em%20desenvolvimento-yellow )
![Tecnologia: React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black )
![Tecnologia: Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white )
![Tecnologia: PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=white )

## 🚀 Visão Geral do Produto

O Data Analyzer AI é uma plataforma SaaS (Software as a Service) projetada para transformar dados brutos de vendas em insights de negócio acionáveis. A ferramenta permite que pequenas e médias empresas façam upload de suas planilhas, e nossa IA entrega análises personalizadas, ajudando na tomada de decisão estratégica.

Este repositório contém o **Produto Mínimo Viável (MVP)**, que estabelece a fundação completa da aplicação, incluindo autenticação de usuários, processamento de dados e a arquitetura para integração com IA.

---

## 📋 Features Atuais (O que já está pronto)

*   **Arquitetura Full-Stack:** Aplicação dividida em um back-end (Node.js/Express) e um front-end (React).
*   **Autenticação Segura:** Sistema completo de registro e login de usuários com senhas criptografadas (bcrypt) e gerenciamento de sessão via JSON Web Tokens (JWT).
*   **Upload e Processamento de Dados:** Funcionalidade para usuários autenticados fazerem upload de planilhas Excel (.xlsx).
*   **Validação e Armazenamento:** O back-end processa os dados da planilha, valida as informações e as armazena em um banco de dados PostgreSQL, utilizando o ORM Prisma.
*   **Isolamento de Dados (Multitenancy):** A arquitetura garante que cada usuário só possa visualizar e interagir com os dados que ele mesmo enviou.
*   **Dashboard Interativo:** Uma interface de usuário que exibe os dados processados em uma tabela e fornece a interface para as próximas funcionalidades de IA.
*   **Estrutura para IA:** O back-end já possui um serviço e um endpoint (`/api/analysis`) prontos para se comunicar com a API da OpenAI, demonstrando a arquitetura para a funcionalidade principal.

---

## ⚠️ Status Atual e Próximos Passos

O projeto está funcional, mas em fase de desenvolvimento ativo. A funcionalidade de análise com IA está estruturada, mas a integração final está pausada.

O **Roadmap** de desenvolvimento inclui:

1.  **Lapidação do Front-end:** Melhorar a interface do usuário (UI) e a experiência do usuário (UX), tornando o dashboard mais intuitivo e visualmente atraente.
2.  **Finalizar a Integração com IA:** Ativar a chamada à API da OpenAI e exibir os relatórios gerados na interface.
3.  **Implementar Dashboards com Gráficos:** Adicionar visualizações de dados dinâmicas (usando Chart.js ou Recharts).
4.  **Evoluir para um Sistema de Gestão:** Criar módulos para que o usuário possa registrar vendas diretamente na plataforma.
5.  **Implementar o Modelo de Negócio:** Adicionar um sistema de créditos e assinaturas (via Stripe).

---

## ⚙️ Como Rodar o Projeto Localmente com Docker

Este projeto é totalmente containerizado, o que significa que você pode rodar a aplicação inteira (Front-end, Back-end e Banco de Dados) com um único comando, sem precisar instalar Node.js ou PostgreSQL na sua máquina.

### Pré-requisitos
*   Docker e Docker Compose instalados.

### Passos para Execução

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/guilhermeccandido/data-analyzer.git
    cd data-analyzer
    ```

2.  **Configure as Variáveis de Ambiente:**
    *   O arquivo `docker-compose.yml` já contém as configurações de ambiente necessárias para a comunicação entre os containers.
    *   **Importante:** Você ainda precisa fornecer suas chaves secretas. Edite o arquivo `docker-compose.yml` e substitua os valores de placeholder para `JWT_SECRET` e `OPENAI_API_KEY` no serviço `backend`.
        ```yaml
        # Dentro do docker-compose.yml, no serviço 'backend':
        environment:
          DATABASE_URL: "postgresql://postgres:admin@postgres-db:5432/data_analyzer_db"
          JWT_SECRET: "SUA_CHAVE_SECRETA_SUPER_COMPLEXA_AQUI" # <-- TROQUE AQUI
          OPENAI_API_KEY: "sk-SUA_CHAVE_DA_OPENAI_AQUI"      # <-- E AQUI
        ```

3.  **Build e Início dos Containers:**
    *   No terminal, na raiz do projeto (onde está o `docker-compose.yml` ), execute o comando para construir as imagens e iniciar os containers:
    ```bash
    docker-compose up --build
    ```
    *   O comando `--build` é importante na primeira vez para criar as imagens a partir dos `Dockerfile`. Nas próximas vezes, você pode usar apenas `docker-compose up`.

4.  **Execute a Migração do Banco de Dados (Apenas na Primeira Vez):**
    *   O back-end pode não iniciar corretamente na primeira vez, pois as tabelas do banco de dados ainda não existem.
    *   Enquanto o `docker-compose up` está rodando em um terminal, abra um **segundo terminal** e execute o seguinte comando para aplicar as migrações do Prisma dentro do container do back-end:
    ```bash
    docker-compose exec backend npx prisma migrate dev
    ```
    *   Após a migração, o serviço do back-end deve reiniciar automaticamente e se conectar com sucesso ao banco.

5.  **Acesse a Aplicação:**
    *   Abra seu navegador e acesse: **http://localhost**
    *   O front-end estará rodando na porta 80, e se comunicará com o back-end que está na porta 3002, tudo orquestrado pelo Docker.

### Parando a Aplicação
*   Para parar todos os containers, pressione `Ctrl + C` no terminal onde o `docker-compose up` está rodando, e depois execute:
    ```bash
    docker-compose down
    ```