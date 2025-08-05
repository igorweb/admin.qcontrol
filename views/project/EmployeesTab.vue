<script setup>
const { t } = useI18n()
const project = inject('project')

const headers = [
	{
		title: t('table.id'),
		key: 'id',
	},
	{
		title: t('employee.name'),
		key: 'name',
	},
	{
		title: t('employee.role'),
		key: 'role',
	},
	{
		title: t('table.actions'),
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
		component: resolveComponent('ProjectEmployeesTabActions'),
	},
]
const addButton = resolveComponent('ProjectEmployeesTabAdd')

const {
	data,
	total,
	page,
	limit,
	sort,
	refresh,
	filters: filtersModel,
} = await apiIndex(`projects/${project.value.id}/employees`)
</script>

<template>
	<VRow>
		<VCol cols="12">
			<VCard>
				<Table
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
			</VCard>
		</VCol>
	</VRow>
</template>
