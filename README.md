# Planning Poker Online 🎴

Uma aplicação web simples e fácil de hospedar para realização de estimativas colaborativas usando Planning Poker. Permite que equipes façam votações em tempo real com suporte a múltiplas escalas (Fibonacci, T-shirt ou personalizada).

## Funcionalidades 🚀

- ✅ **Escalas de votação**: Fibonacci (1,2,3,5,8,13,21), T-shirt (XS,S,M,L,XL) ou personalizada
- ✅ **Modo observador**: Participantes podem entrar como observadores sem influenciar a média
- ✅ **Tempo real**: Sincronização em tempo real entre todos os participantes
- ✅ **Cálculo de média**: Média dos votos com sugestão automática do valor mais próximo
- ✅ **Sem cadastro**: Acesso livre apenas com um nome de usuário
- ✅ **Timeout prolongado**: Participantes mantêm conexão por até 5 minutos mesmo com quedas temporárias
- ✅ **Botão sair**: Possibilidade de sair voluntariamente da sala a qualquer momento

---

## Pré-requisitos 📋

Antes de começar, certifique-se de ter instalado:

### 1. **Node.js** (v18 ou superior)
   - Download: https://nodejs.org/
   - Verificar instalação:
     ```bash
     node --version
     npm --version
     ```

### 2. **Yarn** (gerenciador de pacotes)
   - Instalar globalmente:
     ```bash
     npm install -g yarn
     ```
   - Verificar instalação:
     ```bash
     yarn --version
     ```

### 3. **PostgreSQL** (banco de dados)
   - Download: https://www.postgresql.org/download/
   - Verificar instalação:
     ```bash
     psql --version
     ```
   - Certifique-se de que o serviço PostgreSQL está rodando

### 4. **Git** (controle de versão)
   - Download: https://git-scm.com/
   - Verificar instalação:
     ```bash
     git --version
     ```

---

## Passo 1: Clonar o repositório 📥

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/planning-poker.git

# Entrar no diretório
cd planning-poker
```

**Nota**: Substitua `https://github.com/seu-usuario/planning-poker.git` pela URL real do seu repositório.

---

## Passo 2: Instalar as dependências 📦

```bash
# Entrar no diretório do Next.js
cd nextjs_space

# Instalar dependências com yarn
yarn install
```

Isso irá:
- Baixar o Next.js
- Instalar o Prisma (ORM para banco de dados)
- Instalar componentes de UI (Framer Motion, Lucide Icons, etc)
- Instalar outras dependências necessárias

---

## Passo 3: Configurar o Banco de Dados 🗄️

### 3.1 Criar um banco de dados PostgreSQL

Abra um terminal e acesse o PostgreSQL:

```bash
# Entrar no PostgreSQL (Linux/Mac)
psql -U postgres

# Ou no Windows:
psql -U postgres -h localhost
```

Dentro do psql, crie um banco de dados:

```sql
CREATE DATABASE planning_poker_dev;
```

Saia do psql:
```sql
\q
```

### 3.2 Configurar variáveis de ambiente

Crie um arquivo `.env` na pasta `nextjs_space`:

```bash
cd nextjs_space
touch .env
```

Adicione o seguinte conteúdo ao arquivo `.env`:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/planning_poker_dev"
```

**Importante**: Certifique-se de que:
- `postgres` é seu usuário PostgreSQL (padrão)
- `postgres` é sua senha PostgreSQL (substitua pela sua senha se diferente)
- `5432` é a porta padrão do PostgreSQL
- `planning_poker_dev` é o nome do banco criado anteriormente

Exemplo com senha diferente:
```
DATABASE_URL="postgresql://postgres:sua-senha-aqui@localhost:5432/planning_poker_dev"
```

### 3.3 Executar as migrações do banco de dados

```bash
# Gerar o Prisma Client
yarn prisma generate

# Aplicar as migrações (criar tabelas)
yarn prisma db push
```

Ao executar `yarn prisma db push`, você pode ser perguntado se deseja criar o banco de dados. Digite `y` (sim) e pressione Enter.

---

## Passo 4: Executar a aplicação localmente 🏃

Ainda na pasta `nextjs_space`, execute:

```bash
yarn dev
```

Você deve ver uma saída similar a:

```
▲ Next.js 14.2.28
  - Local:        http://localhost:3000
  - Environments: .env
  - Experiments (use with caution):
    · outputFileTracingRoot
```

---

## Passo 5: Acessar a aplicação 🌐

Abra seu navegador e acesse:

```
http://localhost:3000
```

Você verá a página inicial do Planning Poker com opções para:
- **Criar Nova Sala**: Escolha a escala de votação e inicie uma sessão
- **Entrar em uma Sala**: Cole o código da sala para participar de uma votação existente

---

## Como usar a aplicação 📝

### Criar uma sala

1. Na página inicial, clique em **"Criar Sala"**
2. Escolha a escala de votação:
   - **Fibonacci**: 1, 2, 3, 5, 8, 13, 21
   - **T-Shirt Sizes**: XS, S, M, L, XL
   - **Personalizada**: Defina seus próprios valores (ex: 1 a 5)
3. Clique em **"Criar Sala"**
4. Copie o link compartilhável e envie para sua equipe

### Entrar em uma sala

1. Você receberá um link com o código da sala
2. Acesse o link ou cole o código na página inicial
3. Digite seu nome
4. Escolha se é **"Participante"** (votante) ou **"Observador"**
5. Clique em **"Entrar"**

### Votar

1. Clique no cartão que representa sua estimativa
2. O cartão selecionado será destacado em roxo
3. Todos veem que você votou (mas não qual valor)

### Revelar votos

1. Quando todos votarem, clique em **"Revelar Votos"**
2. Você verá:
   - Todos os votos de cada participante
   - **Média** dos votos numéricos
   - **Sugestão** do valor Fibonacci/personalizado mais próximo
   - **Distribuição** dos votos em gráfico

### Nova votação

1. Clique em **"Nova Votação"** para resetar e começar novamente
2. Os votos anteriores são apagados

### Sair da sala

1. Clique no botão **"Sair"** (vermelho) no header
2. Você será removido da sala imediatamente

---

## Troubleshooting 🔧

### Erro: "ECONNREFUSED" ao tentar conectar ao banco

**Solução**: Certifique-se de que:
- O serviço PostgreSQL está rodando
- A `DATABASE_URL` no arquivo `.env` está correta
- O banco `planning_poker_dev` foi criado

**Windows**: Verifique em `Serviços` → `PostgreSQL`
**Mac**: Execute `brew services start postgresql`
**Linux**: Execute `sudo systemctl start postgresql`

### Erro: "Module not found" após instalar dependências

**Solução**: Tente limpar o cache e reinstalar:

```bash
rm -rf node_modules yarn.lock
yarn install
```

### A porta 3000 já está em uso

**Solução**: Use uma porta diferente:

```bash
PORT=3001 yarn dev
```

Então acesse `http://localhost:3001`

### Erro ao executar Prisma migrations

**Solução**: Tente resetar o banco de dados:

```bash
# Remover e recriar o banco (cuidado: apaga todos os dados)
yarn prisma migrate reset
```

---

## Estrutura do Projeto 📁

```
planning-poker/
├── nextjs_space/              # Aplicação Next.js
│   ├── app/                   # Rotas e páginas
│   │   ├── api/              # APIs backend
│   │   ├── room/             # Página de sala dinâmica
│   │   ├── page.tsx          # Página inicial
│   │   └── layout.tsx        # Layout raiz
│   ├── components/            # Componentes React
│   │   ├── home-content.tsx
│   │   ├── room-content.tsx
│   │   ├── voting-cards.tsx
│   │   ├── participants-list.tsx
│   │   └── vote-results.tsx
│   ├── prisma/               # Configuração do banco de dados
│   │   └── schema.prisma     # Schema do banco
│   ├── lib/                  # Funções utilitárias
│   ├── .env                  # Variáveis de ambiente (não commitar)
│   ├── package.json
│   └── tsconfig.json
└── README.md                  # Este arquivo
```

---

## Tecnologias Utilizadas 🛠️

- **Next.js 14**: Framework React moderno
- **TypeScript**: Tipagem estática em JavaScript
- **Prisma**: ORM para banco de dados
- **PostgreSQL**: Banco de dados
- **Tailwind CSS**: Estilização CSS
- **Framer Motion**: Animações suaves
- **SWR**: Fetching de dados em tempo real
- **Lucide Icons**: Ícones SVG

---

## Sugestões para produção 🚀

Para fazer o deploy em produção:

1. **Use um banco de dados gerenciado** (Heroku PostgreSQL, AWS RDS, etc)
2. **Configure variáveis de ambiente** no seu host (Vercel, Netlify, etc)
3. **Ative HTTPS** para segurança
4. **Configure domínio customizado** se desejado
5. **Implemente rate limiting** para evitar abuso
6. **Adicione logging e monitoramento** (Sentry, LogRocket, etc)

---

## Contribuindo 🤝

Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Fazer melhorias no código
- Traduzir para outras linguagens

---

## Licença 📄

Este projeto é de código aberto e disponível sob a licença MIT.

---

## Suporte 💬

Tem dúvidas? Abra uma issue no repositório ou entre em contato.

**Aproveite o Planning Poker! 🎉**
