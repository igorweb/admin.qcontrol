<script setup>
const i18n = useI18n()
const cols = [
	{
		title: i18n.t('gpr.table_title'),
		key: 'title',
	},
	{
		title: i18n.t('gpr.table_duration'),
		key: 'duration',
	},
	{
		title: i18n.t('gpr.table_real_duration'),
		key: 'real_duration',
	},
	{
		title: i18n.t('gpr.table_start'),
		key: 'start',
		type: 'date',
	},
	{
		title: i18n.t('gpr.table_end'),
		key: 'end',
		type: 'date',
	},
	{
		title: i18n.t('gpr.table_completed'),
		key: 'completed',
	},
]

const workChartIsVisible = ref(false)
const workChartData = ref()

function openChart(item) {
	workChartIsVisible.value = true
	workChartData.value = item
}
</script>

<template>
	<ObjectGprEquipmentChart v-model:isVisible="workChartIsVisible" :work="workChartData" />

	<ObjectWorksTable
		:cols="cols"
		:colStyle="{ height: '41px', padding: 0 }"
		:headStyle="{ height: '65px' }">
		<template #title="{ item }">
			<div variant="text" @click="openChart(item)" class="work-title">
				{{ item.title }}
				<VTooltip activator="parent" location="top" max-width="400">
					{{ item.title }}
				</VTooltip>
			</div>
		</template>
	</ObjectWorksTable>
</template>

<style scoped>
.work-title {
	cursor: pointer;
	max-width: 200px;
	overflow: hidden;
}
</style>
