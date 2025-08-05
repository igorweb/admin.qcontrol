<script setup>
const i18n = useI18n()
const props = defineProps({
	title: {
		type: String,
	},
	filters: {
		type: Array,
	},
	isAddButton: {
		type: Boolean,
		default: false,
	},
	hideFiltersRow: {
		type: Boolean,
		default: false,
	},
	addButton: {
		type: Object,
	},
	actionsButton: {
		type: Object,
	},
	defaultFilters: {
		type: Object,
		default: {},
	},
})

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('employees', { defaultFilters: props.defaultFilters })

let addButton = null
if (props.addButton) {
	addButton = props.addButton
} else if (props.isAddButton) {
	addButton = resolveComponent('EmployeeAdd')
}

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
	{
		title: i18n.t('table.actions'),
		key: 'actions',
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
			if (value) {
				return getSettingsItem(settings().employee.roles, value).title
			}
		},
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: props.actionsButton ?? resolveComponent('EmployeeListActions'),
	},
]

let filters = []

if (props.filters) {
	filters = props.filters
} else {
	filters = [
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
}
</script>

<template>
	<Table
		:title="title"
		:headers="headers"
		:cols="cols"
		:items="data"
		:total="total"
		:search="true"
		:filters="filters"
		:add-button="addButton"
		:hideFiltersRow="hideFiltersRow"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
