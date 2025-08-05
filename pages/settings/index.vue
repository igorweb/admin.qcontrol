<script setup>
const i18n = useI18n()
const headers = [
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('settings.key'),
		key: 'key',
	},
	{
		title: i18n.t('settings.title'),
		key: 'title',
	},
]
const cols = [
	{
		key: 'item.title',
		type: 'link',
		to: (item) => {
			return { name: 'settings-id', params: { id: item.id } }
		},
	},
]

const { data, total, page, limit, sort, refresh } = await apiIndex('settings', {
	defaultFilters: { editable: 1 },
	defaultLimit: 1000,
})
</script>

<template>
	<Table
		v-if="data"
		:title="title"
		:headers="headers"
		:cols="cols"
		:items="data.filter((item) => item.editable)"
		:total="total"
		:hideFiltersRow="true"
		:search="false"
		v-model:limit="limit"
		v-model:page="page"
		v-model:sort="sort"
		@submit="refresh()" />
</template>
