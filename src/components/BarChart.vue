<template>
  <!-- Grafico de barras feito com SVG puro + Vue computed -->
  <div class="bar-chart-wrapper">
    <svg :viewBox="`0 0 ${svgWidth} ${svgHeight}`" class="bar-chart-svg" role="img" :aria-label="ariaLabel">
      <!-- Grid lines -->
      <line
        v-for="(line, i) in gridLines"
        :key="`grid-${i}`"
        :x1="padding.left"
        :y1="line.y"
        :x2="svgWidth - padding.right"
        :y2="line.y"
        stroke="currentColor"
        stroke-opacity="0.08"
        stroke-width="1"
      />

      <!-- Y-axis labels -->
      <text
        v-for="(line, i) in gridLines"
        :key="`ylabel-${i}`"
        :x="padding.left - 6"
        :y="line.y + 4"
        text-anchor="end"
        font-size="10"
        fill="currentColor"
        opacity="0.5"
      >{{ line.label }}</text>

      <!-- Bars groups -->
      <g v-for="(group, gi) in barGroups" :key="group.label">
        <!-- Income bar -->
        <rect
          :x="group.x"
          :y="group.incomeY"
          :width="barWidth"
          :height="group.incomeH"
          :fill="incomeColor"
          rx="3"
          class="bar-rect"
        >
          <title>{{ group.label }}: Receitas {{ formatCurrency(data[gi].income) }}</title>
        </rect>
        <!-- Expense bar -->
        <rect
          :x="group.x + barWidth + barGap"
          :y="group.expenseY"
          :width="barWidth"
          :height="group.expenseH"
          :fill="expenseColor"
          rx="3"
          class="bar-rect"
        >
          <title>{{ group.label }}: Despesas {{ formatCurrency(data[gi].expense) }}</title>
        </rect>
        <!-- X label -->
        <text
          :x="group.x + barWidth + barGap / 2"
          :y="svgHeight - padding.bottom + 14"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
          opacity="0.6"
        >{{ group.label }}</text>
      </g>
    </svg>

    <!-- Legenda -->
    <div class="chart-legend row q-gutter-md q-mt-sm justify-center">
      <div class="legend-item">
        <span class="legend-dot" :style="{ background: incomeColor }" />
        <span class="text-caption">Receitas</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot" :style="{ background: expenseColor }" />
        <span class="text-caption">Despesas</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true },
  incomeColor: { type: String, default: '#21ba45' },
  expenseColor: { type: String, default: '#c10015' },
})

const svgWidth = 520
const svgHeight = 220
const padding = { top: 16, right: 16, bottom: 30, left: 52 }
const barGap = 3
const groupGap = 18

const chartWidth = computed(() => svgWidth - padding.left - padding.right)
const chartHeight = computed(() => svgHeight - padding.top - padding.bottom)

const barWidth = computed(() => {
  if (!props.data.length) return 20
  const total = props.data.length * (2 * 1 + barGap + groupGap) - groupGap
  return Math.floor((chartWidth.value - total) / (props.data.length * 2))
})

const maxValue = computed(() => {
  const vals = props.data.flatMap(d => [d.income, d.expense])
  return Math.max(...vals, 1)
})

const gridLines = computed(() => {
  const steps = 4
  return Array.from({ length: steps + 1 }, (_, i) => {
    const val = (maxValue.value / steps) * (steps - i)
    const y = padding.top + (i / steps) * chartHeight.value
    return { y, label: val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(0) }
  })
})

const barGroups = computed(() => {
  const groupWidth = barWidth.value * 2 + barGap + groupGap
  return props.data.map((d, i) => {
    const x = padding.left + i * groupWidth
    const incomeH = (d.income / maxValue.value) * chartHeight.value
    const expenseH = (d.expense / maxValue.value) * chartHeight.value
    return {
      label: d.month,
      x,
      incomeY: padding.top + chartHeight.value - incomeH,
      incomeH,
      expenseY: padding.top + chartHeight.value - expenseH,
      expenseH,
    }
  })
})

const ariaLabel = computed(() => `Grafico de barras com receitas e despesas mensais`)

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}
</script>

<style lang="scss" scoped>
.bar-chart-wrapper { width: 100%; }
.bar-chart-svg { width: 100%; height: auto; }
.bar-rect { transition: opacity 0.2s; cursor: pointer; }
.bar-rect:hover { opacity: 0.75; }
.legend-item { display: flex; align-items: center; gap: 6px; }
.legend-dot { width: 10px; height: 10px; border-radius: 50%; display: inline-block; }
</style>
