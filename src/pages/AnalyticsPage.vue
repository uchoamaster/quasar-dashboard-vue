<template>
  <q-page class="analytics-page q-pa-md">
    <div class="text-h6 text-weight-bold q-mb-md">Analises Financeiras</div>

    <!-- Linha 1: grafico de barras grande + taxa de poupanca -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-md-8">
        <ChartCard title="Evolucao Mensal: Receitas x Despesas">
          <BarChart :data="store.monthlyData" />
          <div class="row q-gutter-lg q-mt-md justify-center">
            <div class="text-center">
              <div class="text-caption text-grey-6">Melhor mes</div>
              <div class="text-positive text-weight-bold">{{ formatCurrency(maxIncomeMonth.income) }}</div>
              <div class="text-caption">{{ maxIncomeMonth.month }}</div>
            </div>
            <div class="text-center">
              <div class="text-caption text-grey-6">Maior despesa</div>
              <div class="text-negative text-weight-bold">{{ formatCurrency(maxExpenseMonth.expense) }}</div>
              <div class="text-caption">{{ maxExpenseMonth.month }}</div>
            </div>
          </div>
        </ChartCard>
      </div>

      <div class="col-12 col-md-4">
        <ChartCard title="Taxa de Poupanca">
          <div class="savings-gauge column items-center q-py-md">
            <div class="gauge-ring q-mb-md">
              <svg viewBox="0 0 120 120" width="120" height="120">
                <circle cx="60" cy="60" r="48" fill="none" stroke="currentColor" stroke-opacity="0.08" stroke-width="12" />
                <circle
                  cx="60" cy="60" r="48"
                  fill="none"
                  :stroke="savingsRateColor"
                  stroke-width="12"
                  stroke-linecap="round"
                  :stroke-dasharray="`${circumference} ${circumference}`"
                  :stroke-dashoffset="strokeDashOffset"
                  transform="rotate(-90, 60, 60)"
                  style="transition: stroke-dashoffset 0.8s ease"
                />
                <text x="60" y="60" text-anchor="middle" dy="6" font-size="18" font-weight="700" fill="currentColor">
                  {{ store.savingsRate }}%
                </text>
              </svg>
            </div>
            <div class="text-center">
              <div class="text-caption text-grey-6">Saldo poupado</div>
              <div :class="`text-${savingsRateTextColor}`" class="text-h6 text-weight-bold">{{ formatCurrency(store.balance) }}</div>
            </div>

            <q-separator class="q-my-md full-width" />

            <div class="full-width q-px-sm">
              <div class="row justify-between text-caption q-mb-xs">
                <span>Receitas</span><span class="text-positive text-weight-bold">{{ formatCurrency(store.totalIncome) }}</span>
              </div>
              <div class="row justify-between text-caption">
                <span>Despesas</span><span class="text-negative text-weight-bold">{{ formatCurrency(store.totalExpense) }}</span>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>
    </div>

    <!-- Linha 2: rosca por categoria + barras horizontais -->
    <div class="row q-col-gutter-md">
      <div class="col-12 col-md-5">
        <ChartCard title="Despesas por Categoria">
          <DonutChart :data="store.expensesByCategory" />
        </ChartCard>
      </div>

      <div class="col-12 col-md-7">
        <ChartCard title="Distribuicao de Despesas (barras horizontais)">
          <div class="q-mt-sm">
            <div
              v-for="(cat, i) in store.expensesByCategory"
              :key="cat.name"
              class="category-bar-row q-mb-md"
            >
              <div class="row items-center justify-between text-caption q-mb-xs">
                <span class="text-weight-medium">{{ cat.name }}</span>
                <span class="text-weight-bold">{{ formatCurrency(cat.value) }}</span>
              </div>
              <q-linear-progress
                :value="cat.value / maxCategoryValue"
                :color="barColors[i % barColors.length]"
                rounded
                size="10px"
                track-color="grey-3"
              />
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useDashboardStore } from 'src/stores/dashboard'
import ChartCard from 'components/ChartCard.vue'
import BarChart from 'components/BarChart.vue'
import DonutChart from 'components/DonutChart.vue'

const store = useDashboardStore()

const barColors = ['primary', 'teal', 'purple', 'orange', 'indigo', 'red', 'cyan', 'green']

const maxCategoryValue = computed(() => {
  const cats = store.expensesByCategory
  return cats.length ? Math.max(...cats.map(c => c.value)) : 1
})

const maxIncomeMonth = computed(() => {
  return store.monthlyData.reduce((a, b) => a.income > b.income ? a : b, store.monthlyData[0] ?? {})
})

const maxExpenseMonth = computed(() => {
  return store.monthlyData.reduce((a, b) => a.expense > b.expense ? a : b, store.monthlyData[0] ?? {})
})

const circumference = 2 * Math.PI * 48

const strokeDashOffset = computed(() => {
  const pct = Math.max(0, Math.min(store.savingsRate, 100)) / 100
  return circumference * (1 - pct)
})

const savingsRateColor = computed(() => {
  if (store.savingsRate >= 30) return '#21ba45'
  if (store.savingsRate >= 10) return '#f2a900'
  return '#c10015'
})

const savingsRateTextColor = computed(() => {
  if (store.balance >= 0) return 'positive'
  return 'negative'
})

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}
</script>

<style lang="scss" scoped>
.analytics-page { max-width: 1400px; margin: 0 auto; }
.savings-gauge { width: 100%; }
.category-bar-row { width: 100%; }
</style>
