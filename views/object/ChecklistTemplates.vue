<script setup>
const emit = defineEmits(['submit'])
const object = inject('object')
const i18n = useI18n()
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('checklist.title'),
		key: 'title',
	},
	{
		title: i18n.t('checklist.created_at'),
		key: 'created_at',
	},
	{
		title: i18n.t('checklist.repeat'),
		key: 'repeat',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]

const addButton = checkRole(['pm', 'teamlead'])
	? resolveComponent('ObjectChecklistTemplateAdd')
	: null

const cols = [
	{
		key: 'item.created_at',
		type: 'date',
	},
	{
		key: 'item.repeat',
		handler: (value) => i18n.t('repeats.' + settings().repeats.find((item) => item === value)),
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectChecklistTemplateActions'),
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
} = await apiIndex('checklist-templates', {
	defaultFilters: {
		object_id: object.value.id,
	},
})

function submit(e) {
	refresh()
	emit('submit', e)
}
</script>

<template>
	<Table
		:title="$t('checklist.templates')"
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
		@submit="submit" />
</template>
