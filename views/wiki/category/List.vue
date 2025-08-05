<script setup>
const i18n = useI18n()
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('wiki.category_title'),
		key: 'title',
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
			return { name: 'wiki-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('WikiCategoryActions'),
	},
]
const addButton = resolveComponent('WikiCategoryAdd')

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('wiki-categories')
</script>

<template>
	<Table
		:title="title"
		:headers="headers"
		:cols="cols"
		:items="data"
		:total="total"
		:add-button="addButton"
		:search="false"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
