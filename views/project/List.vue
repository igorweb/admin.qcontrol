<script setup>
import { VDataTableServer } from 'vuetify/labs/VDataTable'

const props = defineProps({
	isAddButton: {
		type: Boolean,
		default: true,
	},
})
const i18n = useI18n()
const employee = inject('employee')
const apiParams =
	employee && employee.value?.id ? { defaultFilters: { 'employees.id': employee.value.id } } : {}

const { data, total, sort, page, limit, filters, refresh } = await apiIndex('projects', apiParams)

const headers = [
	{
		title: '',
		key: 'data-table-expand',
		width: 10,
	},
	{
		title: i18n.t('table.id'),
		key: 'id',
	},
	{
		title: i18n.t('project.title'),
		key: 'title',
	},
	{
		title: i18n.t('project.objects_count'),
		key: 'objects_count',
	},
	{
		title: i18n.t('project.progress'),
		key: 'progress',
	},
	{
		title: i18n.t('project.date_start'),
		key: 'date_start',
	},
	{
		title: i18n.t('project.date_end'),
		key: 'date_end',
	},
]

const lastSortKey = ref(null)

function updateOptions(options) {
	const sortBy = options?.sortBy?.[0]
	let prefix = '-'
	let key = 'id'

	if (sortBy?.order && sortBy?.key) {
		prefix = sortBy.order === 'desc' ? '-' : ''
		key = sortBy.key
	} else {
		prefix = ''
		key = lastSortKey.value
	}

	lastSortKey.value = key

	sort.value = prefix + key
}

const sortBy = computed(() => {
	if (sort.value) {
		const order = sort.value.startsWith('-') ? 'desc' : 'asc'
		const key = order === 'desc' ? sort.value.slice(1) : sort.value

		return [{ key, order }]
	}

	return [{ key: 'id', order: 'desc' }]
})
</script>

<template>
	<VCard>
		<VCardText class="d-flex flex-wrap gap-4">
			<SelectPerPage v-model:value="limit" :total="total" />

			<VSpacer />

			<div class="d-flex align-center flex-wrap gap-4">
				<div style="inline-size: 10rem">
					<AppTextField
						@keyup.enter="(e) => (filters.title = e.target.value)"
						:placeholder="$t('project.search_placeholder')"
						density="compact" />
				</div>

				<ProjectAdd v-if="isAddButton" @submit="refresh()" />
			</div>
		</VCardText>

		<VDivider />

		<VDataTableServer
			:headers="headers"
			:items="data"
			:items-per-page="limit"
			:items-length="total"
			:sort-by="sortBy"
			:no-data-text="$t('table.no_data_text')"
			@update:options="updateOptions">
			<template #expanded-row="slotProps">
				<ProjectObjectsRow :project="slotProps.item" :headersLength="headers.length" />
			</template>

			<template #item.title="{ item }">
				<NuxtLink :to="{ name: 'projects-id', params: { id: item.id } }">
					{{ item.title }}
				</NuxtLink>
			</template>

			<template #item.progress="{ item }">
				<span>{{ item.progress }}%</span>
				<VProgressLinear
					:height="6"
					:model-value="item.progress"
					rounded
					:color="getProgressColor(item.progress)" />
			</template>

			<template #bottom>
				<VDivider />

				<Pagination v-model:page="page" :total="total" :limit="limit" />
			</template>
		</VDataTableServer>
	</VCard>
</template>

<style>
.object-title {
	padding: 10px 15px;
	background: #fff1d9;
	color: #ffab1d;
	font-weight: bold;
}
</style>
