# ⏱️ Rastreador de Tempo e Hábitos

Aplicação web para acompanhar o tempo gasto em atividades diárias, organizar tarefas por categorias e construir hábitos consistentes — com **análises geradas por IA** (Google Gemini).

> Mini-projeto desenvolvido para a disciplina **ESP T1 ES C4** com apoio de IA generativa.

---

## ✨ Funcionalidades

- **Timer em tempo real** — Iniciar / Pausar / Continuar / Resetar / Salvar. Estado persiste entre reloads.
- **Registro manual** de atividades — descrição, tag, data/hora de início e duração (horas + minutos).
- **Lista com filtros** — busca textual, período (hoje / semana / mês / tudo) e tag. Editar e excluir inline.
- **Tags personalizáveis** — 6 tags semente + criação ilimitada com 10 cores.
- **Hábitos** — cadastro com ícone, cor, meta semanal (1-7 dias). Marcação diária via faixa visual da semana, contador de sequência (streak) e progresso vs meta.
- **Dashboard** — estatísticas do dia/semana/mês, gráfico de pizza por tag, barras por dia, atividades recentes.
- **Relatórios** — distribuição percentual por tag, ranking visual e tempo por dia (semana/mês).
- **Insights com IA (Gemini)** — três análises sob demanda:
  - **Resumo da semana** narrativo
  - **Insights sobre hábitos** (feedback motivacional)
  - **Sugestões de melhoria** (3 dicas acionáveis)
- **Modo escuro** — claro / escuro / sistema (acompanha o SO em tempo real).
- **Interface 100% responsiva** — mobile-first, sidebar deslizante no celular.
- **Persistência local** — tudo salvo no LocalStorage (sem backend, sem login).

---

## 📸 Screenshots

| Dashboard | Hábitos |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Hábitos](screenshots/habits.png) |

| Atividades | Timer |
|---|---|
| ![Atividades](screenshots/activities.png) | ![Timer](screenshots/timer.png) |

| Relatórios | Insights |
|---|---|
| ![Relatórios](screenshots/reports.png) | ![Insights](screenshots/insights.png) |

| Configurações |
|---|
| ![Configurações](screenshots/settings.png) |

---

## 🛠️ Stack

| Camada | Tecnologia |
|---|---|
| Build | [Vite 5](https://vitejs.dev/) |
| UI | [React 18](https://react.dev/) + [TypeScript 5](https://www.typescriptlang.org/) (`strict: true`) |
| Estilo | [Tailwind CSS 3](https://tailwindcss.com/) com `darkMode: 'class'` |
| Estado | [Zustand](https://github.com/pmndrs/zustand) com middleware `persist` |
| Roteamento | [React Router 6](https://reactrouter.com/) (lazy routes) |
| Gráficos | [Recharts](https://recharts.org/) |
| Datas | [date-fns](https://date-fns.org/) com locale pt-BR |
| Ícones | [Lucide React](https://lucide.dev/) |
| IA | [Google Gemini API](https://ai.google.dev/) (`gemini-3-flash-preview`) via REST |

---

## 🚀 Como executar

### Pré-requisitos

- Node.js 18+
- npm

### Passo a passo

```bash
# Clone o repositório
git clone https://github.com/jpaulo789b/rastreador-tempo-habitos.git
cd rastreador-tempo-habitos

# Instale as dependências
npm install

# (Opcional) Configure a chave do Gemini
cp .env.example .env
# edite .env e cole sua chave em VITE_GEMINI_API_KEY

# Rode o projeto
npm run dev
# abre http://localhost:5173
```

### Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção (`tsc -b && vite build`) |
| `npm run preview` | Preview local do build de produção |
| `npm run type-check` | Verificação de tipos sem emitir arquivos |
| `npm run lint` | ESLint com regras estritas |

---

## 🤖 Integração com Gemini

A aplicação usa o **Google Gemini** para gerar análises em linguagem natural sobre seu tempo e hábitos. Há **duas formas** de configurar a chave:

### Opção 1 — Tela de Configurações (recomendado)

1. Abra a aplicação
2. Vá em **Configurações** no menu lateral
3. Cole sua chave em "Integração com Gemini" e salve

A chave fica salva apenas no `LocalStorage` deste navegador. Útil quando o avaliador clona o projeto e quer testar com a chave dele.

### Opção 2 — Variável de ambiente

1. Crie um `.env` na raiz (use `.env.example` como base)
2. Defina `VITE_GEMINI_API_KEY=sua_chave`
3. Reinicie o `npm run dev`

> ⚠️ **Aviso de segurança**: variáveis prefixadas com `VITE_` são incluídas no bundle JavaScript enviado ao navegador. Se você publicar este projeto na web (Vercel, Netlify, etc.), **qualquer pessoa pode extrair sua chave** abrindo o DevTools. Use a Opção 1 em deploys públicos.

A precedência é **UI > .env > nenhuma chave**. Sem chave, os botões de análise mostram um aviso amigável direcionando para Configurações.

### Obtendo uma chave grátis

[Google AI Studio](https://aistudio.google.com/app/apikey) oferece quota generosa gratuita.

---

## 📁 Estrutura do projeto

```
src/
├── App.tsx                 # Router com rotas lazy
├── main.tsx                # Entry point
├── index.css               # Tailwind base
├── components/
│   ├── ui/                 # Primitivos (Button, Card, Input, Modal...)
│   ├── layout/             # AppShell, Sidebar, Header, PageContainer, ThemeToggle
│   ├── timer/              # TimerDisplay, TimerControls
│   ├── activities/         # ActivityForm, ActivityList, ActivityFilters, TagSelect
│   ├── habits/             # HabitCard, HabitForm, HabitWeekStrip, IconPicker
│   ├── charts/             # TagDistributionChart, TimeByDayChart, TimeByTagChart
│   ├── dashboard/          # StatCard, RecentActivities
│   └── insights/           # AnalysisCard, MarkdownLite
├── pages/                  # Uma rota = um arquivo
├── stores/                 # Zustand stores (UI, tags, activities, habits, timer, gemini)
├── services/
│   └── gemini.ts           # Cliente REST + prompts
├── hooks/                  # useDarkMode, useTimer, useStats, useFilteredActivities
├── utils/                  # date, format, stats, habit-stats, id, cn
├── lib/
│   ├── colors.ts           # Tokens semânticos → classes Tailwind
│   └── habit-icons.ts      # Catálogo curado de ícones para hábitos
└── types/                  # Activity, Habit, Tag (tipos centralizados)
```

---

## 🎨 Decisões de arquitetura

- **Persistência por domínio**: cada store Zustand tem sua própria chave no LocalStorage (`rth.activities`, `rth.habits`, `rth.timer`, `rth.tags`, `rth.ui`, `rth.gemini`) — facilita inspecionar/limpar dados isoladamente.
- **Timer sem ticking no estado**: o tempo decorrido é derivado de `Date.now() - startedAt + accumulatedMs`, computado por um hook local com `setInterval(250ms)`. Evita re-renders globais a cada tick.
- **Lazy routes** via `React.lazy()` + `Suspense` — apenas o Dashboard é eager. Recharts vai num vendor chunk separado.
- **Color tokens centralizados** ([src/lib/colors.ts](src/lib/colors.ts)) — strings de classe Tailwind em um único lugar para o purge JIT detectar todas as variações.
- **Strict TypeScript**: `noUncheckedIndexedAccess`, `noUnusedLocals`, `exactOptionalPropertyTypes` desabilitado para permitir `Partial<T>`.
- **Markdown lite próprio**: a saída do LLM é limitada via prompts a **negrito** + listas, então um renderizador de ~30 linhas substitui `react-markdown` (40kb economizados).

---

## 🧪 Como testar manualmente

1. **Timer**: vá em `/timer`, digite "Estudo", escolha tag, clique Iniciar, espere uns segundos, Pause, depois Salvar.
2. **Atividade manual**: vá em `/atividades`, "Nova atividade", preencha duração 1h 30min, salve.
3. **Filtros**: experimente busca textual e mude o período/tag.
4. **Hábito**: `/habitos` → "Novo hábito" → escolha ícone/cor/meta. Marque alguns dias da semana.
5. **Dashboard / Relatórios**: vá nas páginas e veja as estatísticas e gráficos atualizando.
6. **Insights IA**: configure a chave em `/configuracoes`, vá em `/insights`, clique "Gerar análise" em qualquer card.
7. **Modo escuro**: clique no ícone de tema no canto superior direito.
8. **Mobile**: abra no celular ou simule no DevTools — sidebar vira menu hambúrguer.

---

## 📝 Licença

Projeto acadêmico, livre para fins educacionais.

---

🤖 _Desenvolvido com apoio de Claude (Anthropic) e Google Gemini._
