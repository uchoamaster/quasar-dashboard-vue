# QuasarDash - Dashboard Financeiro
 <img width="1895" height="980" alt="image" src="https://github.com/user-attachments/assets/89da4895-9400-4903-864f-aafc3d30ce0d" />
 <img width="1880" height="983" alt="image" src="https://github.com/user-attachments/assets/5992b2f9-01a3-40ae-abb9-df545526cac8" />
 <img width="1890" height="974" alt="image" src="https://github.com/user-attachments/assets/08110fe2-07e4-4141-b2d6-06fb5ccdf69b" />




Dashboard financeiro interativo construido com **Quasar Framework** e **Vue 3**.

## Conceitos Quasar utilizados

### Boot files (src/boot/pinia.js)
Quasar usa arquivos de boot para registrar plugins antes da app montar.
Equivalente ao app.use() no main.js de um projeto Vue puro.

### quasar.config.js
Arquivo central de configuracao do Quasar CLI:
- boot: lista de arquivos de boot a executar
- extras: fontes e icones (material-icons, mdi-v7, roboto-font)
- framework.plugins: plugins globais (Notify, Dialog, Dark)
- framework.config.dark: configuracao do dark mode ('auto' usa preferencia do OS)

### useQuasar() / $q
Composable que expoe toda a API do Quasar em setup scripts:

    const $q = useQuasar()
    $q.dark.toggle()          // alternar dark mode
    $q.dark.isActive          // boolean
    $q.notify({ ... })        // notificacao toast
    $q.dialog({ ... })        // dialog de confirmacao

### QLayout + QDrawer + QHeader
Sistema de layout declarativo com o atributo "view":

    'lHh Lpr lFf'
     ^ header que ocupa toda a largura
         ^ sidebar fixa visivel acima do breakpoint

### Plugins ativos
| Plugin | Uso |
|--------|-----|
| Notify | $q.notify({ type, message }) |
| Dialog | $q.dialog({ title, message, cancel }) |
| Dark   | $q.dark.toggle(), config.dark: 'auto' |

### Utility classes
Quasar oferece classes CSS utilitarias semelhantes ao Tailwind:
- Layout: q-pa-md, q-mb-lg, q-col-gutter-md
- Texto: text-h5, text-caption, text-weight-bold, text-positive
- Cor: bg-primary, text-negative
- Responsive: gt-sm (visivel acima de sm), col-12 col-md-6

## Estrutura do projeto

    src/
      boot/
        pinia.js              # Registra Pinia como plugin
      components/
        KpiCard.vue           # Card de KPI com linear-progress opcional
        ChartCard.vue         # Wrapper de card para graficos
        BarChart.vue          # Grafico de barras SVG puro
        DonutChart.vue        # Grafico de rosca SVG puro
      layouts/
        MainLayout.vue        # QLayout com header gradiente + sidebar
      pages/
        OverviewPage.vue      # Visao geral: KPIs + graficos + transacoes recentes
        TransactionsPage.vue  # Tabela QTable com filtros e CRUD
        AnalyticsPage.vue     # Graficos avancados + gauge de poupanca
      stores/
        dashboard.js          # Pinia store com 30 transacoes + computeds
      router/
        routes.js             # 3 rotas: /, /transactions, /analytics
    quasar.config.js          # Configuracao principal do Quasar CLI

## Graficos sem biblioteca externa

Todos os graficos sao implementados com SVG puro + Vue computed:
- BarChart.vue: rect com altura proporcional ao valor maximo
- DonutChart.vue: arcos calculados com polarToCartesian() e path SVG
- AnalyticsPage.vue: gauge circular com stroke-dashoffset

## Como rodar

    npm install
    npx quasar dev

## Como fazer build

    npx quasar build

## Comparacao com Vue puro

| Quasar               | Vue puro equivalente          |
|----------------------|-------------------------------|
| quasar.config.js     | vite.config.js + main.js      |
| src/boot/plugin.js   | app.use(plugin) em main.js    |
| QLayout / QDrawer    | componentes manuais / Vuetify |
| $q.notify()          | Vue-toastification ou similar |
| $q.dialog()          | componente modal manual       |
| useQuasar()          | nao existe - tudo manual      |
| classes q-pa-md      | Tailwind / UnoCSS             |

## Tecnologias

- Vue 3 - Composition API com script setup
- Quasar Framework v2 - componentes, layout, plugins
- Pinia - gerenciamento de estado
- Vite - bundler via @quasar/app-vite
- SVG - graficos sem biblioteca externa
