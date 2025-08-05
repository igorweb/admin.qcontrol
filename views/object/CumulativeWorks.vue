<script setup>
const i18n = useI18n()
const cols = [
	{
		title: i18n.t('cumulative.table_title'),
		key: 'title',
	},
	{
		title: i18n.t('cumulative.table_cost'),
		key: 'cost',
	},
	{
		title: i18n.t('cumulative.table_avr_cost'),
		key: 'avr_cost',
	},
	{
		title: i18n.t('cumulative.table_start'),
		key: 'start',
		type: 'date',
	},
	{
		title: i18n.t('cumulative.table_end'),
		key: 'end',
		type: 'date',
	},
	{
		title: i18n.t('cumulative.table_cost_percent'),
		key: 'cost_percent',
	},
]
</script>

<template>
	<ObjectWorksTable
		:cols="cols"
		:colStyle="{ height: '41px', padding: 0 }"
		:headStyle="{ height: '65px' }" />
</template>
