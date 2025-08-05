<script setup>
const props = defineProps(['categories'])
const cost = ref(0)
const avrCost = ref(0)
const costPercent = ref(0)

watch(
	() => props.categories,
	() => {
		cost.value = 0
		avrCost.value = 0
		costPercent.value = 0

		props.categories.forEach((category) => {
			cost.value += category.cost
			avrCost.value += category.avr_cost
		})

		costPercent.value =
			cost.value > avrCost.value ? Math.round((avrCost.value / cost.value) * 100) : 100
	},
	{ immediate: true }
)
</script>

<template>
	<VRow>
		<VCol cols="3">
			{{ $t('cumulative.total_actual') }}: {{ formatCost(avrCost) }}
			{{ $t('app.currency') }} ({{ costPercent }} %)
		</VCol>

		<VCol cols="3">
			{{ $t('cumulative.total_planned') }}: {{ formatCost(cost) }} {{ $t('app.currency') }}
		</VCol>
	</VRow>
</template>
