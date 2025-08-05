<script setup>
import { getSettingsTitle } from '@/utils/helpers'

const lang = useI18n()
const props = defineProps({
	isAddButton: {
		type: Boolean,
		default: false,
	},
	isSearch: {
		type: Boolean,
		default: true,
	},
	defaultFilters: {
		type: Object,
		default: {},
	},
	isAllCols: {
		type: Boolean,
		default: false,
	},
})
const headers = [
	{
		title: 'Id',
		key: 'id',
	},
	{
		title: lang.t('object.title'),
		key: 'title',
	},
	{
		title: lang.t('object.date_start'),
		key: 'date_start',
	},
	{
		title: lang.t('object.progress'),
		key: 'progress',
	},
	{
		title: lang.t('object.responsible'),
		key: 'employees',
	},
]

if (props.isAllCols) {
	headers.push({
		title: lang.t('object.status'),
		key: 'status',
	})

	headers.push({
		title: lang.t('object.priority'),
		key: 'priority',
	})
}

let filters = [
	{
		key: 'priority',
		placeholder: 'object.select_priority',
		type: 'select',
		items: settings().object.priorities,
	},
	{
		key: 'title',
		type: 'search',
		placeholder: 'object.search_placeholder',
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
} = await apiIndex('objects', {
	defaultFilters: props.defaultFilters,
})

const cols = [
	{
		key: 'item.title',
		type: 'link',
		to: (item) => {
			return { name: 'objects-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.progress',
		type: 'progress',
	},
	{
		key: 'item.employees',
		type: 'list',
		handler: (value) => {
			return value.map((item) => item.name)
		},
	},
]

if (props.isAllCols) {
	cols.push({
		key: 'item.status',
		handler: (value) => {
			return getSettingsTitle('object.statuses', value)
		},
	})

	cols.push({
		key: 'item.priority',
		handler: (value) => {
			return getSettingsTitle('object.priorities', value)
		},
	})
}

const addButton = props.isAddButton ? resolveComponent('ObjectAdd') : null
</script>

<template>
	<Table
		v-if="data"
		:items="data"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filtersModel="filtersModel"
		:headers="headers"
		:cols="cols"
		:total="total"
		:isSearch="isSearch"
		:filters="filters"
		:addButton="addButton"
		@submit="refresh()" />
</template>
