<script setup>
const i18n = useI18n()
const object = inject('object')
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('prescription.title'),
		key: 'title',
	},
	{
		title: i18n.t('prescription.employee'),
		key: 'employee',
	},
	{
		title: i18n.t('prescription.created_at'),
		key: 'created_at',
	},
	{
		title: i18n.t('prescription.resolve_before'),
		key: 'resolve_before',
	},
	{
		title: i18n.t('prescription.extended_until'),
		key: 'extended_until',
	},
	{
		title: i18n.t('prescription.resolved'),
		key: 'resolved',
	},
	{
		title: i18n.t('prescription.status'),
		key: 'status',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]
const cols = [
	{
		key: 'item.created_at',
		type: 'dateDate',
	},
	{
		key: 'item.resolve_before',
		type: 'dateDate',
	},
	{
		key: 'item.extended_until',
		type: 'dateDate',
	},
	{
		key: 'item.resolved',
		type: 'dateDate',
	},
	{
		key: 'item.title',
		type: 'link',
		to: (item) => {
			return { name: 'prescriptions-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.status',
		type: 'chip',
		items: settings().prescription.statuses,
	},
	{
		key: 'item.employee',
		handler: (value, item) => {
			return value.name
		},
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectPrescriptionActions'),
	},
]

const {
	data,
	total,
	page,
	limit,
	sort,
	filters: filtersModel,
	refresh,
} = await apiIndex('prescriptions', {
	defaultFilters: { object_id: object.value.id },
})

const addButton = resolveComponent('ObjectPrescriptionAdd')
</script>

<template>
	<Table
		:headers="headers"
		:cols="cols"
		:items="data"
		:total="total"
		:search="false"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		:addButton="addButton"
		@submit="refresh" />
</template>
