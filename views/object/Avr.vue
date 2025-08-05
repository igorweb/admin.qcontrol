<script setup>
const i18n = useI18n()
const object = inject('object')
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('avr.work_type'),
		key: 'title',
	},
	{
		title: i18n.t('avr.created_at'),
		key: 'created_at',
	},
	{
		title: i18n.t('avr.employee'),
		key: 'employee',
	},
	{
		title: i18n.t('avr.cost'),
		key: 'cost',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]

const cols = [
	{
		key: 'item.title',
		handler: (value, item) => {
			return item?.work ? item.work?.title : item?.work_category?.title
		},
	},
	{
		key: 'item.created_at',
		type: 'date',
	},
	{
		key: 'item.employee',
		handler: (value) => {
			if (value) {
				return value.name
			}
		},
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectAvrActions'),
	},
]

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('avrs', { defaultFilters: { object_id: object.value.id } })

const addButton = checkRole(['pm']) ? resolveComponent('ObjectAvrAdd') : null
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
