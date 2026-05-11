const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/OverviewPage.vue'), meta: { title: 'Overview' } },
      { path: 'transactions', component: () => import('pages/TransactionsPage.vue'), meta: { title: 'Transacoes' } },
      { path: 'analytics', component: () => import('pages/AnalyticsPage.vue'), meta: { title: 'Analises' } },
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes

