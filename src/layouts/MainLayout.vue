<template>
  <q-layout view="lHh Lpr lFf">
    <!-- HEADER -->
    <q-header elevated class="layout-header">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="text-weight-bold">
          <q-icon name="mdi-chart-line" size="22px" class="q-mr-xs" />
          QuasarDash
        </q-toolbar-title>

        <q-space />

        <div class="kpi-header q-mr-md gt-sm">
          <span class="kpi-label">Saldo</span>
          <span :class="store.balance >= 0 ? 'text-positive' : 'text-negative'" class="kpi-value">
            {{ formatCurrency(store.balance) }}
          </span>
        </div>

        <q-btn flat round :icon="$q.dark.isActive ? 'mdi-weather-sunny' : 'mdi-weather-night'" @click="$q.dark.toggle()">
          <q-tooltip>{{ $q.dark.isActive ? 'Modo claro' : 'Modo escuro' }}</q-tooltip>
        </q-btn>

        <q-btn flat round icon="mdi-refresh" @click="refreshData">
          <q-tooltip>Gerar novos dados</q-tooltip>
        </q-btn>
      </q-toolbar>
    </q-header>

    <!-- SIDEBAR -->
    <q-drawer v-model="leftDrawerOpen" show-if-above bordered class="layout-drawer">
      <div class="drawer-brand q-pa-md">
        <q-icon name="mdi-chart-areaspline" size="32px" color="primary" />
        <div class="q-ml-sm">
          <div class="text-weight-bold text-subtitle1">QuasarDash</div>
          <div class="text-caption text-grey-6">Dashboard Financeiro</div>
        </div>
      </div>

      <q-separator />

      <q-list padding>
        <q-item-label header class="text-overline text-grey-6 q-pt-md">Menu</q-item-label>

        <q-item
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          exact
          clickable
          v-ripple
          active-class="nav-item-active"
          class="nav-item rounded-borders q-mb-xs"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>{{ item.label }}</q-item-section>
        </q-item>
      </q-list>

      <q-separator />

      <div class="q-pa-md">
        <div class="text-caption text-grey-6 q-mb-xs">Resumo do mes</div>
        <div class="row q-gutter-sm">
          <div class="col">
            <div class="text-caption text-grey-6">Receitas</div>
            <div class="text-positive text-weight-bold text-caption">{{ formatCurrency(store.totalIncome) }}</div>
          </div>
          <div class="col">
            <div class="text-caption text-grey-6">Despesas</div>
            <div class="text-negative text-weight-bold text-caption">{{ formatCurrency(store.totalExpense) }}</div>
          </div>
        </div>
      </div>
    </q-drawer>

    <!-- MAIN CONTENT -->
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useDashboardStore } from 'src/stores/dashboard'

const $q = useQuasar()
const store = useDashboardStore()
const leftDrawerOpen = ref(false)

function toggleLeftDrawer() { leftDrawerOpen.value = !leftDrawerOpen.value }

function refreshData() {
  store.refreshData()
  $q.notify({ type: 'positive', message: 'Dados atualizados!', icon: 'mdi-check-circle', position: 'top-right', timeout: 1500 })
}

function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

const navItems = [
  { to: '/', label: 'Overview', icon: 'mdi-view-dashboard' },
  { to: '/transactions', label: 'Transacoes', icon: 'mdi-swap-horizontal' },
  { to: '/analytics', label: 'Analises', icon: 'mdi-chart-bar' },
]
</script>

<style lang="scss" scoped>
.layout-header {
  background: linear-gradient(135deg, #1565c0 0%, #0d47a1 100%);
}
.kpi-header { display: flex; flex-direction: column; align-items: flex-end; line-height: 1.2; }
.kpi-label { font-size: 0.7rem; opacity: 0.8; text-transform: uppercase; letter-spacing: 0.04em; }
.kpi-value { font-size: 0.95rem; font-weight: 700; }
.drawer-brand { display: flex; align-items: center; min-height: 64px; }
.nav-item { border-radius: 8px; }
.nav-item-active {
  background: rgba(21, 101, 192, 0.12);
  color: #1565c0;
  .q-icon { color: #1565c0; }
}
</style>
