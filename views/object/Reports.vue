<script setup>
const object = inject('object')
const i18n = useI18n()

const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('report.work_type'),
		key: 'work',
	},
	{
		title: i18n.t('report.created_at'),
		key: 'date',
	},
	{
		title: i18n.t('report.workers'),
		key: 'workers',
	},
	{
		title: i18n.t('report.equipment'),
		key: 'equipment',
	},
	{
		title: i18n.t('report.status'),
		key: 'status',
	},
	{
		title: i18n.t('report.completed'),
		key: 'completed',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]

const cols = [
	{
		key: 'item.work',
		type: 'link',
		handler: (value) => {
			return value.title
		},
		to: (item) => {
			return { name: 'reports-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.date',
		handler: (value) => {
			return dateDate(value)
		},
	},
	{
		key: 'item.status',
		type: 'chip',
		items: settings().report.statuses,
	},
	{
		key: 'item.completed',
		type: 'progress',
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectReportActions'),
	},
]
let filters = [
	{
		key: 'date_interval',
		placeholder: i18n.t('report.created_at'),
		type: 'select',
		items: settings().report.dates,
	},
	{
		key: 'status',
		placeholder: i18n.t('report.status'),
		type: 'select',
		items: settings().report.statuses,
	},
	{
		key: 'id',
		type: 'search',
		placeholder: i18n.t('report.search_by_id'),
	},
]

const addButton = checkRole(['admin', 'pm', 'teamlead'])
	? resolveComponent('ObjectReportAdd')
	: null

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('reports', {
	defaultFilters: {
		object_id: object.value.id,
	},
})
</script>

<template>
	<Table
		:headers="headers"
		:cols="cols"
		:items="data"
		:total="total"
		:search="true"
		:filters="filters"
		:add-button="addButton"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
