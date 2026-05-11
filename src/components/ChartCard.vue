<template>
  <q-card flat bordered class="chart-card">
    <q-card-section class="row items-center justify-between q-pb-sm">
      <div class="text-subtitle2 text-weight-bold">{{ title }}</div>
      <slot name="actions" />
    </q-card-section>
    <q-separator />
    <q-card-section>
      <slot />
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
})
</script>

<style lang="scss" scoped>
.chart-card {
  border-radius: 12px !important;
  height: 100%;
}
</style>
