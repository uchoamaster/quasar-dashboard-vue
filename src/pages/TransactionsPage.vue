<template>
  <q-page class="transactions-page q-pa-md">
    <div class="q-mb-md row items-center justify-between">
      <div>
        <div class="text-h6 text-weight-bold">Transacoes</div>
        <div class="text-caption text-grey-6">{{ store.filteredTransactions.length }} registros encontrados</div>
      </div>
      <q-btn color="primary" icon="mdi-plus" label="Nova transacao" no-caps @click="showDialog = true" />
    </div>

    <!-- Filtros -->
    <q-card flat bordered class="q-mb-md" style="border-radius: 12px">
      <q-card-section class="row q-col-gutter-md items-center">
        <div class="col-12 col-sm-4">
          <q-input
            v-model="store.searchQuery"
            dense
            outlined
            placeholder="Buscar por descricao..."
            clearable
          >
            <template #prepend><q-icon name="mdi-magnify" /></template>
          </q-input>
        </div>
        <div class="col-12 col-sm-4">
          <q-select
            v-model="store.categoryFilter"
            :options="store.categories"
            dense
            outlined
            label="Categoria"
          />
        </div>
        <div class="col-12 col-sm-4">
          <q-btn-toggle
            v-model="store.typeFilter"
            spread
            no-caps
            unelevated
            dense
            toggle-color="primary"
            :options="[
              { label: 'Todos', value: 'all' },
              { label: 'Receitas', value: 'income' },
              { label: 'Despesas', value: 'expense' },
            ]"
          />
        </div>
      </q-card-section>
    </q-card>

    <!-- Tabela de transacoes -->
    <q-card flat bordered style="border-radius: 12px; overflow: hidden">
      <q-table
        :rows="store.filteredTransactions"
        :columns="columns"
        row-key="id"
        flat
        :rows-per-page-options="[10, 20, 50]"
        :rows-per-page-label="'Por pagina'"
        :no-data-label="'Nenhuma transacao encontrada'"
      >
        <!-- Coluna tipo -->
        <template #body-cell-type="{ row }">
          <q-td>
            <q-chip
              :color="row.type === 'income' ? 'positive' : 'negative'"
              text-color="white"
              size="sm"
              square
            >
              <q-icon :name="row.type === 'income' ? 'mdi-arrow-down' : 'mdi-arrow-up'" size="14px" class="q-mr-xs" />
              {{ row.type === 'income' ? 'Receita' : 'Despesa' }}
            </q-chip>
          </q-td>
        </template>

        <!-- Coluna categoria -->
        <template #body-cell-category="{ row }">
          <q-td>
            <q-badge :color="categoryColor(row.category)" outline>{{ row.category }}</q-badge>
          </q-td>
        </template>

        <!-- Coluna valor -->
        <template #body-cell-amount="{ row }">
          <q-td class="text-right">
            <span :class="row.type === 'income' ? 'text-positive' : 'text-negative'" class="text-weight-bold">
              {{ row.type === 'income' ? '+' : '-' }}{{ formatCurrency(row.amount) }}
            </span>
          </q-td>
        </template>

        <!-- Coluna data -->
        <template #body-cell-date="{ row }">
          <q-td>{{ formatDate(row.date) }}</q-td>
        </template>

        <!-- Coluna acoes -->
        <template #body-cell-actions="{ row }">
          <q-td class="text-right">
            <q-btn
              flat round dense size="sm"
              icon="mdi-delete"
              color="negative"
              @click="removeTransaction(row)"
            >
              <q-tooltip>Remover transacao</q-tooltip>
            </q-btn>
          </q-td>
        </template>
      </q-table>
    </q-card>

    <!-- Dialog nova transacao -->
    <q-dialog v-model="showDialog" persistent>
      <q-card style="min-width: 380px; border-radius: 12px">
        <q-card-section class="row items-center justify-between q-pb-none">
          <div class="text-h6">Nova Transacao</div>
          <q-btn icon="mdi-close" flat round dense @click="showDialog = false" />
        </q-card-section>

        <q-card-section class="q-gutter-md">
          <q-input v-model="form.description" label="Descricao" outlined dense :rules="[v => !!v || 'Obrigatorio']" />
          <q-input v-model.number="form.amount" label="Valor (R$)" outlined dense type="number" step="0.01" min="0" :rules="[v => v > 0 || 'Valor invalido']" />
          <q-select v-model="form.category" :options="categories" label="Categoria" outlined dense />
          <q-btn-toggle
            v-model="form.type"
            spread no-caps unelevated dense
            toggle-color="primary"
            :options="[{ label: 'Receita', value: 'income' }, { label: 'Despesa', value: 'expense' }]"
          />
          <q-input v-model="form.date" label="Data" outlined dense type="date" />
        </q-card-section>

        <q-card-actions align="right" class="q-pa-md">
          <q-btn flat label="Cancelar" @click="showDialog = false" />
          <q-btn color="primary" label="Adicionar" no-caps @click="submitTransaction" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useQuasar } from 'quasar'
import { useDashboardStore } from 'src/stores/dashboard'

const $q = useQuasar()
const store = useDashboardStore()

const showDialog = ref(false)
const categories = ['Alimentacao', 'Transporte', 'Lazer', 'Salario', 'Freelance', 'Saude', 'Educacao', 'Outros']

const form = reactive({
  description: '',
  amount: null,
  category: 'Outros',
  type: 'expense',
  date: new Date().toISOString().split('T')[0],
})

const columns = [
  { name: 'description', label: 'Descricao', field: 'description', align: 'left', sortable: true },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left', sortable: true },
  { name: 'category', label: 'Categoria', field: 'category', align: 'left', sortable: true },
  { name: 'amount', label: 'Valor', field: 'amount', align: 'right', sortable: true },
  { name: 'date', label: 'Data', field: 'date', align: 'left', sortable: true },
  { name: 'actions', label: '', field: 'actions', align: 'right' },
]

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

function submitTransaction() {
  if (!form.description || !form.amount || form.amount <= 0) {
    $q.notify({ type: 'negative', message: 'Preencha todos os campos corretamente.' })
    return
  }
  store.addTransaction({ ...form })
  showDialog.value = false
  Object.assign(form, { description: '', amount: null, category: 'Outros', type: 'expense', date: new Date().toISOString().split('T')[0] })
  $q.notify({ type: 'positive', message: 'Transacao adicionada!', position: 'top-right', timeout: 1500 })
}

function removeTransaction(tx) {
  $q.dialog({
    title: 'Confirmar',
    message: `Remover "${tx.description}"?`,
    cancel: true,
    persistent: true,
  }).onOk(() => {
    store.removeTransaction(tx.id)
    $q.notify({ type: 'negative', message: 'Transacao removida', position: 'top-right', timeout: 1500 })
  })
}
</script>

<style lang="scss" scoped>
.transactions-page { max-width: 1400px; margin: 0 auto; }
</style>
