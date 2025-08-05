<script setup>
const object = inject('object')
const i18n = useI18n()
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('document.title'),
		key: 'title',
	},
	{
		title: i18n.t('document.created_at'),
		key: 'created_at',
	},
	{
		title: i18n.t('document.date'),
		key: 'date',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]
const cols = [
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectDocumentActions'),
	},
	{
		key: 'item.created_at',
		type: 'date',
	},
	{
		key: 'item.date',
		type: 'date',
	},
]
let filters = [
	{
		key: 'date_interval',
		placeholder: i18n.t('document.created_at'),
		type: 'select',
		items: settings().report.dates,
	},
	{
		key: 'title',
		type: 'search',
		placeholder: i18n.t('document.search_by_title'),
	},
]

const addButton = resolveComponent('ObjectDocumentAdd')

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('object-documents', { defaultFilters: { object_id: object.value.id } })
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
		@submit="refresh" />
</template>
