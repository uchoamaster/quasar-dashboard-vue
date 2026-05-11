import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// Dados simulados de transacoes
function generateTransactions() {
  const categories = ['Alimentacao', 'Transporte', 'Lazer', 'Salario', 'Freelance', 'Saude', 'Educacao', 'Outros']
  const types = ['income', 'expense', 'expense', 'expense', 'income', 'expense', 'expense', 'expense']
  const descriptions = [
    'Supermercado Extra', 'Uber', 'Netflix', 'Salario mensal', 'Projeto freelance',
    'Farmacia', 'Curso online', 'Conta de luz', 'Restaurante', 'Posto de gasolina',
    'Spotify', 'Academia', 'Consulta medica', 'Livros', 'Ifood', 'Estacionamento'
  ]

  const now = new Date()
  const result = []

  for (let i = 0; i < 30; i++) {
    const catIdx = Math.floor(Math.random() * categories.length)
    const date = new Date(now)
    date.setDate(date.getDate() - Math.floor(Math.random() * 60))
    const isIncome = types[catIdx] === 'income'

    result.push({
      id: `tx-${i}`,
      description: descriptions[Math.floor(Math.random() * descriptions.length)],
      category: categories[catIdx],
      type: types[catIdx],
      amount: isIncome
        ? parseFloat((Math.random() * 4000 + 1000).toFixed(2))
        : parseFloat((Math.random() * 500 + 10).toFixed(2)),
      date: date.toISOString().split('T')[0],
    })
  }

  return result.sort((a, b) => new Date(b.date) - new Date(a.date))
}

// Dados de grafico - ultimos 6 meses
function generateMonthlyData() {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
  return months.map(month => ({
    month,
    income: parseFloat((Math.random() * 3000 + 4000).toFixed(2)),
    expense: parseFloat((Math.random() * 2000 + 1500).toFixed(2)),
  }))
}

export const useDashboardStore = defineStore('dashboard', () => {
  const transactions = ref(generateTransactions())
  const monthlyData = ref(generateMonthlyData())
  const categoryFilter = ref('Todas')
  const typeFilter = ref('all')
  const searchQuery = ref('')

  // KPIs computados
  const totalIncome = computed(() =>
    transactions.value
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0)
  )

  const totalExpense = computed(() =>
    transactions.value
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  )

  const balance = computed(() => totalIncome.value - totalExpense.value)

  const savingsRate = computed(() =>
    totalIncome.value > 0
      ? Math.round((balance.value / totalIncome.value) * 100)
      : 0
  )

  // Transacoes filtradas
  const filteredTransactions = computed(() => {
    return transactions.value.filter(t => {
      const matchCat = categoryFilter.value === 'Todas' || t.category === categoryFilter.value
      const matchType = typeFilter.value === 'all' || t.type === typeFilter.value
      const matchSearch = !searchQuery.value || t.description.toLowerCase().includes(searchQuery.value.toLowerCase())
      return matchCat && matchType && matchSearch
    })
  })

  // Gastos por categoria para o grafico de pizza
  const expensesByCategory = computed(() => {
    const map = {}
    transactions.value
      .filter(t => t.type === 'expense')
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })
    return Object.entries(map)
      .map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) }))
      .sort((a, b) => b.value - a.value)
  })

  // Lista de categorias unicas
  const categories = computed(() => {
    const cats = [...new Set(transactions.value.map(t => t.category))]
    return ['Todas', ...cats.sort()]
  })

  // Acoes
  function addTransaction(tx) {
    transactions.value.unshift({
      id: `tx-${Date.now()}`,
      ...tx,
    })
  }

  function removeTransaction(id) {
    transactions.value = transactions.value.filter(t => t.id !== id)
  }

  function refreshData() {
    transactions.value = generateTransactions()
    monthlyData.value = generateMonthlyData()
  }

  return {
    transactions,
    monthlyData,
    categoryFilter,
    typeFilter,
    searchQuery,
    totalIncome,
    totalExpense,
    balance,
    savingsRate,
    filteredTransactions,
    expensesByCategory,
    categories,
    addTransaction,
    removeTransaction,
    refreshData,
  }
})
