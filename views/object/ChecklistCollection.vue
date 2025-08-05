<script setup>
const props = defineProps(['refresh'])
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
		title: i18n.t('checklist.date'),
		key: 'date',
	},
	{
		title: i18n.t('checklist.created_at'),
		key: 'created_at',
	},
	{
		title: i18n.t('checklist.updated_at'),
		key: 'updated_at',
	},
	{
		title: i18n.t('checklist.employee'),
		key: 'employee',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]

const cols = [
	{
		key: 'item.title',
		type: 'link',
		to: (item) => {
			return { name: 'checklists-id', params: { id: item.id } }
		},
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
		key: 'item.date',
		type: 'dateDate',
	},
	{
		key: 'item.created_at',
		type: 'date',
	},
	{
		key: 'item.updated_at',
		type: 'date',
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('ObjectChecklistCollectionAdd'),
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
} = await apiIndex('checklists', {
	defaultFilters: {
		object_id: object.value.id,
	},
})

watch(
	() => props.refresh,
	() => {
		refresh()
	}
)
</script>

<template>
	<Table
		:title="$t('checklist.checklists')"
		:headers="headers"
		:cols="cols"
		:items="data"
		:total="total"
		:search="true"
		:topText="$t('checklist.add_description')"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
