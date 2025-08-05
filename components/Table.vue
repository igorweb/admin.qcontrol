<script setup>
import { VDataTableServer } from 'vuetify/labs/VDataTable'

const props = defineProps({
	title: {
		type: String,
	},
	limit: {
		type: Number,
		default: 10,
	},
	sort: {
		type: String,
	},
	page: {
		type: Number,
		default: 1,
	},
	filters: {
		type: Array,
		default: [],
	},
	filtersModel: {
		type: Object,
		default: {},
	},
	headers: {
		type: Object,
		required: true,
	},
	cols: {
		type: Array,
	},
	items: {
		type: Array,
		default: null,
	},
	total: {
		type: Number,
		required: true,
	},
	noDataText: {
		type: String,
	},
	addButton: {
		type: Object,
		default: null,
	},
	isSearch: {
		type: Boolean,
		default: true,
	},
	hideFiltersRow: {
		type: Boolean,
		default: false,
	},
	error: {
		type: Object,
	},
	buttonModel: {
		type: Object,
	},
	buttonData: {
		type: Object,
	},
	topText: {
		type: String,
	},
})
const emit = defineEmits([
	'update:filtersModel',
	'update:limit',
	'update:page',
	'update:sort',
	'refresh',
	'submit',
])
const limit = ref(props.limit)
const page = ref(props.page)
const sort = ref(props.sort)
const buttonModel = ref(props.buttonModel)

watch(limit, (newValue) => {
	emit('update:limit', newValue)
})

watch(page, (newValue) => {
	emit('update:page', newValue)
})

watch(sort, (newValue) => {
	emit('update:sort', newValue)
})

const filtersModel = ref(props.filtersModel)

watch(
	filtersModel,
	(newValue) => {
		emit('update:filtersModel', newValue)
	},
	{ deep: true }
)

const headers = props.headers.map((item) => {
	if (item?.key === 'id' && !item?.width) {
		item.width = 10
	} else if (item?.key === 'actions' && !item?.width) {
		item.width = 20
		item.sortable = false
	}

	return item
})

const snackbar = inject('snackbar')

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

	emit('update:sort', sort.value)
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
		<VCardItem v-if="title">
			<VCardTitle>
				{{ title }}
			</VCardTitle>
		</VCardItem>

		<VCardText class="d-flex flex-wrap gap-4" v-if="!hideFiltersRow">
			<SelectPerPage v-model:value="limit" :total="total" />

			<VSpacer />

			<template v-if="filters">
				<template v-for="filter in filters" :key="filter.key">
					<AppSelect
						v-if="filter?.type == 'select'"
						v-model="filtersModel[filter.key]"
						:placeholder="$t(filter.placeholder)"
						:items="filter.items"
						clearable
						clear-icon="tabler-x" />

					<AppTextField
						v-else-if="isSearch && filter?.type == 'search'"
						@keyup.enter="(e) => (filtersModel[filter.key] = e.target.value)"
						:placeholder="$t(filter.placeholder) ?? $t('table.search_placeholder')"
						density="compact" />
				</template>
			</template>

			<tenplate v-if="addButton">
				<component
					:is="addButton"
					:data="buttonData"
					v-model="buttonModel"
					@refresh="(e) => emit('refresh', e)"
					@submit="(e) => emit('submit', e)" />
			</tenplate>

			<div v-if="topText" style="opacity: 0.7">
				{{ topText }}
			</div>
		</VCardText>

		<VDivider />

		<VDataTableServer
			:headers="headers"
			:items="items"
			:items-per-page="limit"
			:items-length="total"
			:sort-by="sortBy"
			:no-data-text="noDataText ?? $t('table.no_data_text')"
			@update:options="updateOptions">
			<template v-slot:[col.key]="{ item, value }" v-for="col in cols" :key="col.key">
				<template v-if="col.type === 'link'">
					<NuxtLink :to="col.to(item)">
						{{ col.handler ? col.handler(value, item) : value }}
					</NuxtLink>
				</template>

				<template v-else-if="col.type === 'progress'">
					<span>{{ value }}%</span>
					<VProgressLinear
						:height="6"
						:model-value="value"
						rounded
						:color="getProgressColor(value)" />
				</template>

				<template v-else-if="col.type === 'list'">
					<div v-for="(row, i) in col.handler(value)" :key="i">
						{{ row }}
					</div>
				</template>

				<template v-else-if="col.type === 'chip'">
					<Chip :items="col.items" :value="value" />
				</template>

				<template v-else-if="col.type === 'actions'">
					<component
						:is="col.component"
						:data="item"
						@refresh="emit('refresh')"
						@submit="emit('submit')">
					</component>
				</template>

				<template v-else-if="col.handler">
					{{ col.handler(value, item) }}
				</template>

				<template v-else-if="col.type == 'date' && value">
					{{ date(value) }}
				</template>

				<template v-else-if="col.type == 'dateDate' && value">
					{{ dateDate(value) }}
				</template>
			</template>

			<template #bottom>
				<VDivider />

				<Pagination v-model:page="page" :total="total" :limit="limit" />
			</template>
		</VDataTableServer>
	</VCard>
</template>
