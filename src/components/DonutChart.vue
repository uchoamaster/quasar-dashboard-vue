<template>
  <!-- Grafico de pizza feito com SVG (conic-gradient via path arcs) -->
  <div class="donut-wrapper">
    <svg :viewBox="`0 0 ${size} ${size}`" class="donut-svg" role="img" aria-label="Grafico de rosca por categoria">
      <g :transform="`translate(${cx}, ${cy})`">
        <path
          v-for="(slice, i) in slices"
          :key="slice.name"
          :d="slice.path"
          :fill="colors[i % colors.length]"
          class="donut-slice"
          @mouseenter="activeIndex = i"
          @mouseleave="activeIndex = null"
          :style="activeIndex === i ? 'transform: scale(1.04); transform-origin: center;' : ''"
        >
          <title>{{ slice.name }}: {{ formatCurrency(slice.value) }} ({{ slice.pct }}%)</title>
        </path>
        <!-- Hole -->
        <circle :r="innerRadius" fill="transparent" class="donut-hole" />
        <!-- Center text -->
        <text text-anchor="middle" dy="-6" font-size="11" fill="currentColor" opacity="0.6">
          {{ activeIndex !== null ? slices[activeIndex]?.name : 'Total' }}
        </text>
        <text text-anchor="middle" dy="14" font-size="13" font-weight="700" fill="currentColor">
          {{ activeIndex !== null ? formatCurrencyShort(slices[activeIndex]?.value) : formatCurrencyShort(total) }}
        </text>
      </g>
    </svg>

    <!-- Legenda lateral -->
    <div class="donut-legend q-mt-md">
      <div
        v-for="(slice, i) in slices"
        :key="slice.name"
        class="legend-row"
        @mouseenter="activeIndex = i"
        @mouseleave="activeIndex = null"
        :class="{ 'legend-row--active': activeIndex === i }"
      >
        <span class="legend-color" :style="{ background: colors[i % colors.length] }" />
        <span class="legend-name text-caption">{{ slice.name }}</span>
        <span class="legend-pct text-caption text-weight-bold">{{ slice.pct }}%</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  data: { type: Array, required: true },
})

const size = 180
const cx = size / 2
const cy = size / 2
const outerRadius = 80
const innerRadius = 50
const activeIndex = ref(null)

const colors = ['#1565c0','#21ba45','#c10015','#f2a900','#9c27b0','#31ccec','#ff6b35','#a5d6a7']

const total = computed(() => props.data.reduce((s, d) => s + d.value, 0))

function polarToCartesian(angle, r) {
  const rad = (angle - 90) * (Math.PI / 180)
  return { x: r * Math.cos(rad), y: r * Math.sin(rad) }
}

function describeArc(startAngle, endAngle) {
  const s = polarToCartesian(startAngle, outerRadius)
  const e = polarToCartesian(endAngle, outerRadius)
  const largeArc = endAngle - startAngle > 180 ? 1 : 0
  const si = polarToCartesian(startAngle, innerRadius)
  const ei = polarToCartesian(endAngle, innerRadius)
  return [
    `M ${s.x} ${s.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${e.x} ${e.y}`,
    `L ${ei.x} ${ei.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${si.x} ${si.y}`,
    'Z'
  ].join(' ')
}

const slices = computed(() => {
  let current = 0
  return props.data.map(d => {
    const angle = (d.value / total.value) * 360
    const start = current
    const end = current + angle
    current = end
    return {
      name: d.name,
      value: d.value,
      pct: Math.round((d.value / total.value) * 100),
      path: describeArc(start, end),
    }
  })
})

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)
}

function formatCurrencyShort(v) {
  if (!v) return ''
  if (v >= 1000) return `R$ ${(v / 1000).toFixed(1)}k`
  return `R$ ${v.toFixed(0)}`
}
</script>

<style lang="scss" scoped>
.donut-wrapper { display: flex; flex-direction: column; align-items: center; }
.donut-svg { width: 180px; height: 180px; overflow: visible; }
.donut-slice { transition: transform 0.15s; cursor: pointer; }
.donut-legend { width: 100%; max-width: 260px; }
.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 6px;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.15s;
}
.legend-row--active { background: rgba(0,0,0,0.06); }
.legend-color { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.legend-name { flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.legend-pct { flex-shrink: 0; }
</style>
