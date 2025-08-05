<script setup>
const i18n = useI18n()
const project = inject('project')
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('employee.name'),
		key: 'name',
	},
	{
		title: i18n.t('employee.role'),
		key: 'role',
	},
]
const cols = [
	{
		key: 'item.name',
		type: 'link',
		to: (item) => {
			return { name: 'employees-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.role',
		handler: (value) => {
			return getSettingsItem(settings().employee.roles, value)?.title
		},
	},
]
const filters = [
	{
		key: 'role',
		placeholder: i18n.t('employee.role'),
		type: 'select',
		items: settings().employee.roles,
	},
	{
		key: 'name',
		type: 'search',
		placeholder: i18n.t('employee.search_placeholder'),
	},
]
const {
	data,
	total,
	page,
	limit,
	sort,
	error,
	filters: filtersModel,
} = await apiIndex('employees', {
	defaultFilters: {
		'projects.id': project.value.id,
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
		:error="error"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel" />
</template>
