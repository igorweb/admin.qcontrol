<script setup>
const project = inject('project')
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
		title: i18n.t('document.date_start'),
		key: 'date_start',
	},
	{
		title: i18n.t('document.date_end'),
		key: 'date_end',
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
		component: resolveComponent('ProjectDocumentActions'),
	},
	{
		key: 'item.created_at',
		type: 'date',
	},
	{
		key: 'item.date_start',
		type: 'date',
	},
	{
		key: 'item.date_end',
		type: 'date',
	},
]

let filters = [
	{
		key: 'date',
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

const addButton = resolveComponent('ProjectDocumentAdd')

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('project-documents', {
	defaultFilters: {
		project_id: project.value.id,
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
		:addButton="addButton"
		:buttonData="{ project_id: project.id }"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
