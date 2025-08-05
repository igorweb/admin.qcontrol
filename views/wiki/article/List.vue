<script setup>
const i18n = useI18n()
const addButton = resolveComponent('WikiArticleAdd')
const headers = [
	{
		title: 'Id',
		key: 'id',
	},
	{
		title: i18n.t('wiki.article_title'),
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
			return { name: 'wiki-articles-id', params: { id: item.id } }
		},
	},
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('WikiArticleActions'),
	},
]
const filters = [
	{
		key: 'title',
		type: 'search',
		placeholder: i18n.t('table.search_placeholder'),
	},
]

const route = useRoute('wiki-id')
const categoryId = route.params.id

const {
	data: articles,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex('wiki-articles', { defaultFilters: { wiki_category_id: categoryId } })

const { data: category } = await apiShow('wiki-categories', categoryId)

provide('category', category.value)
</script>

<template>
	<Caption
		:title="category.title"
		:to="{
			name: 'wiki',
		}" />

	<Table
		:headers="headers"
		:cols="cols"
		:items="articles"
		:total="total"
		:filters="filters"
		:add-button="addButton"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		v-model:filters-model="filtersModel"
		@submit="refresh()" />
</template>
