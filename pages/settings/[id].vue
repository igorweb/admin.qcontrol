<script setup>
const i18n = useI18n()
const route = useRoute('settings-id')
const headers = [
	{
		title: i18n.t('settings.value'),
		key: 'value',
	},
	{
		title: i18n.t('settings.color'),
		key: 'color',
	},
	{
		title: i18n.t('table.actions'),
		key: 'actions',
	},
]
const cols = [
	{
		key: 'item.actions',
		type: 'actions',
		component: resolveComponent('SettingsActions'),
	},
]
const addButton = resolveComponent('SettingsAdd')

const { data, refresh } = await apiShow('settings', route.params.id)

const items = ref(data.value.value)
watch(
	() => data.value,
	() => {
		items.value = data.value.value
	},
	{ deep: true }
)
</script>

<template>
	<Caption :title="$t(data.title)" :to="{ name: 'settings' }" />

	<Table
		:title="title"
		:headers="headers"
		:cols="cols"
		:items="items"
		:search="false"
		:addButton="addButton"
		@submit="refresh()" />
</template>
