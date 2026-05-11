<template>
  <q-card class="kpi-card" :class="`kpi-card--${color}`" flat bordered>
    <q-card-section>
      <div class="row items-start no-wrap">
        <div class="col">
          <div class="kpi-label text-caption text-uppercase text-weight-bold">{{ label }}</div>
          <div class="kpi-value text-h5 text-weight-bold q-mt-xs">{{ formattedValue }}</div>
          <div v-if="subtitle" class="kpi-subtitle text-caption q-mt-xs" :class="`text-${subtitleColor}`">
            <q-icon :name="subtitleIcon" size="xs" />
            {{ subtitle }}
          </div>
        </div>
        <q-icon :name="icon" size="40px" class="kpi-icon" :class="`text-${color}`" />
      </div>
    </q-card-section>
    <q-linear-progress v-if="progress !== undefined" :value="progress / 100" :color="color" class="kpi-progress" />
  </q-card>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  icon: { type: String, default: 'mdi-cash' },
  color: { type: String, default: 'primary' },
  format: { type: String, default: 'currency' },
  subtitle: { type: String, default: '' },
  subtitleColor: { type: String, default: 'grey-6' },
  subtitleIcon: { type: String, default: 'mdi-trending-up' },
  progress: { type: Number, default: undefined },
})

const formattedValue = computed(() => {
  if (props.format === 'currency') {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(props.value)
  }
  if (props.format === 'percent') return `${props.value}%`
  return props.value
})
</script>

<style lang="scss" scoped>
.kpi-card {
  border-radius: 12px !important;
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: default;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0,0,0,0.12) !important;
  }
}

.kpi-card--positive { border-left: 4px solid #21ba45 !important; }
.kpi-card--negative { border-left: 4px solid #c10015 !important; }
.kpi-card--primary { border-left: 4px solid #1565c0 !important; }
.kpi-card--info { border-left: 4px solid #31ccec !important; }

.kpi-label { opacity: 0.8; letter-spacing: 0.06em; }
.kpi-icon { opacity: 0.18; }
.kpi-progress { border-radius: 0 0 12px 12px; height: 4px; }
</style>
