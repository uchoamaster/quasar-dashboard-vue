<template>
  <q-page class="overview-page q-pa-md">
    <!-- KPI Cards -->
    <div class="row q-col-gutter-md q-mb-md">
      <div class="col-12 col-sm-6 col-md-3">
        <KpiCard
          label="Saldo Atual"
          :value="store.balance"
          icon="mdi-wallet"
          :color="store.balance >= 0 ? 'positive' : 'negative'"
          subtitle="Receitas - Despesas"
          :subtitle-icon="store.balance >= 0 ? 'mdi-trending-up' : 'mdi-trending-down'"
          :subtitle-color="store.balance >= 0 ? 'positive' : 'negative'"
        />
      </div>
      <div class="col-12 col-sm-6 col-md-3">
        <KpiCard
          label="Total Receitas"
          :value="store.totalIncome"
          icon="mdi-arrow-down-circle"
          color="positive"
          subtitle="Entradas do periodo"
          subtitle-icon="mdi-trending-up"
          subtitle-color="positive"
        />
      </div>
      <div class="col-12 col-sm-6 col-md-3">
        <KpiCard
          label="Total Despesas"
          :value="store.totalExpense"
          icon="mdi-arrow-up-circle"
          color="negative"
          subtitle="Saidas do periodo"
          subtitle-icon="mdi-trending-down"
          subtitle-color="negative"
        />
      </div>
      <div class="col-12 col-sm-6 col-md-3">
        <KpiCard
          label="Taxa de Poupanca"
          :value="store.savingsRate"
          icon="mdi-piggy-bank"
          color="info"
          format="percent"
          :subtitle="`${store.totalCards ?? store.transactions.length} transacoes`"
          subtitle-icon="mdi-swap-horizontal"
          subtitle-color="info"
          :progress="store.savingsRate"
        />
      </div>
    </div>

    <!-- Charts Row -->
    <div class="row q-col-gutter-md q-mb-md">
      <!-- Grafico de barras mensais -->
      <div class="col-12 col-md-8">
        <ChartCard title="Receitas x Despesas (Ultimos 6 meses)">
          <BarChart :data="store.monthlyData" />
        </ChartCard>
      </div>

      <!-- Grafico de rosca por categoria -->
      <div class="col-12 col-md-4">
        <ChartCard title="Despesas por Categoria">
          <DonutChart :data="store.expensesByCategory" />
        </ChartCard>
      </div>
    </div>

    <!-- Ultimas transacoes -->
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <q-card flat bordered style="border-radius: 12px">
          <q-card-section class="row items-center justify-between">
            <div class="text-subtitle2 text-weight-bold">Ultimas Transacoes</div>
            <q-btn flat dense no-caps label="Ver todas" color="primary" to="/transactions" icon-right="mdi-arrow-right" />
          </q-card-section>
          <q-separator />
          <q-list separator>
            <TransitionGroup name="list">
              <q-item v-for="tx in recentTransactions" :key="tx.id" class="q-py-sm">
                <q-item-section avatar>
                  <q-avatar :color="tx.type === 'income' ? 'positive' : 'negative'" text-color="white" size="38px">
                    <q-icon :name="tx.type === 'income' ? 'mdi-arrow-down' : 'mdi-arrow-up'" size="18px" />
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-weight-medium">{{ tx.description }}</q-item-label>
                  <q-item-label caption>
                    <q-badge :color="categoryColor(tx.category)" outline class="q-mr-xs">{{ tx.category }}</q-badge>
                    {{ formatDate(tx.date) }}
                  </q-item-label>
                </q-item-section>
                <q-item-section side>
                  <span :class="tx.type === 'income' ? 'text-positive' : 'text-negative'" class="text-weight-bold">
                    {{ tx.type === 'income' ? '+' : '-' }}{{ formatCurrency(tx.amount) }}
                  </span>
                </q-item-section>
              </q-item>
            </TransitionGroup>
          </q-list>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useDashboardStore } from 'src/stores/dashboard'
import KpiCard from 'components/KpiCard.vue'
import ChartCard from 'components/ChartCard.vue'
import BarChart from 'components/BarChart.vue'
import DonutChart from 'components/DonutChart.vue'

const store = useDashboardStore()

const recentTransactions = computed(() => store.transactions.slice(0, 8))

const categoryColors = {
  Alimentacao: 'orange', Transporte: 'blue', Lazer: 'purple',
  Salario: 'green', Freelance: 'teal', Saude: 'red', Educacao: 'indigo', Outros: 'grey'
}

function categoryColor(cat) { return categoryColors[cat] ?? 'grey' }

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}

function formatDate(d) {
  return new Date(d + 'T00:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
}
</script>

<style lang="scss" scoped>
.overview-page {
  max-width: 1400px;
  margin: 0 auto;
}

.list-enter-active,
.list-leave-active { transition: all 0.3s ease; }
.list-enter-from,
.list-leave-to { opacity: 0; transform: translateX(-16px); }
</style>
