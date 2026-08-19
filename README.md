# Site da AAPV (Associação Amor pela Vida)

Site institucional com painel administrativo, construído em React + Vite,
usando o **mesmo projeto Supabase do site do GT Mulheres**, isolado no
schema `aapv` (não mexe em nenhuma tabela do GT Mulheres).

## Passo a passo para colocar no ar

### 1. Rodar o SQL no Supabase

No [Supabase Dashboard](https://supabase.com/dashboard) do projeto que já é
usado pelo GT Mulheres: **SQL Editor → New query**, cole todo o conteúdo de
[`apps/web/supabase/schema.sql`](apps/web/supabase/schema.sql) e rode. Isso cria:

- O schema `aapv` com as tabelas do site (configurações, valores de PIX,
  galeria, ações, equipe).
- O bucket de storage público `aapv-site-images` (para os uploads feitos
  pelo painel admin).
- As linhas iniciais com o conteúdo que já está no site hoje.

### 2. Expor o schema `aapv` na API (passo obrigatório, fácil de esquecer)

Por padrão o Supabase só expõe alguns schemas pela API. Vá em
**Project Settings → Data API → Exposed schemas** e adicione `aapv` na lista
(mantendo os que já estão lá, incluindo `gtmulheres`). Sem isso o site e o
painel admin ficam mostrando erro `Invalid schema: aapv`.

### 3. Variáveis de ambiente

`apps/web/.env.local` já está preenchido com a URL e a `anon key` do mesmo
projeto Supabase do GT Mulheres (arquivo não vai para o Git). Ao criar o
projeto na Vercel, configure as mesmas duas variáveis em
**Project Settings → Environment Variables**:

```
VITE_SUPABASE_URL=https://yqbyizasqzgijnkxzcep.supabase.co
VITE_SUPABASE_ANON_KEY=<a mesma anon key do .env.local>
```

### 4. Publicar na Vercel

Suba esta pasta para um repositório Git e importe na Vercel. O
`vercel.json` na raiz já configura o build do monorepo
(`npm run build` → `dist/apps/web`) e o redirecionamento de rotas para o
React Router funcionar (inclusive as páginas `/admin`).

## Painel administrativo

Acesse `/admin/login` no site publicado.

- **Usuário:** `aapv`
- **Senha:** `AAPV@2026`

Esse login é fixo, definido em
[`apps/web/src/pages/AdminLogin.jsx`](apps/web/src/pages/AdminLogin.jsx)
(mesmo esquema usado no site do GT Mulheres — sem cadastro de usuários).
Troque usuário/senha nesse arquivo antes de divulgar o site, se quiser.

No painel dá para editar tudo: logo, textos de cada seção, imagens, valores
sugeridos de PIX, os cards de "Ações", a galeria de fotos e a equipe/
organograma.

### PIX — importante

Em **Configurações → PIX** fica a chave PIX exibida no site e o "código PIX
estático" usado quando a pessoa escolhe **Valor Livre** (gere esse código no
app do seu banco como Pix "chave estática", sem valor fixo).

Em **Valores do PIX** ficam os valores sugeridos (R$ 25, R$ 50...). Para
cada valor, cole no campo "Código PIX copia e cola" o código **com o valor
já definido**, gerado no app do seu banco (Pix "cobrança"/"estático" com
valor). Esse código é usado tanto para o QR Code quanto para o botão de
copiar no modal de doação. Enquanto o campo estiver vazio, o site mostra
apenas a chave PIX como alternativa (funciona, mas não é um QR Code
"escaneável" com o valor certo).

## Rodar localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`.
