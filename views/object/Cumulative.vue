<script setup>
const props = defineProps(['refreshKey'])
const i18n = useI18n()
const object = inject('object')
const categories = ref([])
const parentCategories = ref([])
const works = ref([])
const series = ref([])
const options = ref({})
let dataActual = []
let dataPlanned = []
let dataRemainder = []
let dataExcess = []
let chartCategories = []

const { data } = await apiIndex('work-categories', {
	defaultFilters: {
		object_id: object.value.id,
		// avr_cost: 1,
	},
})

categories.value = data.value

parentCategories.value = data.value.filter((category) => category.parent == 0)

concatCategories(0, 0)

dataActual = []
dataPlanned = []
dataRemainder = []
dataExcess = []
chartCategories = []

works.value.forEach((work) => {
	chartCategories.push(work.title)

	if (work.avr_cost > work.cost) {
		dataActual.push(0)
		dataPlanned.push(work.cost)
		dataRemainder.push(0)
		dataExcess.push(work.avr_cost - work.cost)
	} else if (work.avr_cost <= work.cost) {
		dataActual.push(work.avr_cost)
		dataPlanned.push(0)
		dataRemainder.push(work.cost - work.avr_cost)
		dataExcess.push(0)
	}
})

series.value = [
	{
		name: i18n.t('cumulative.chart_actual'),
		data: dataActual,
	},
	{
		name: i18n.t('cumulative.chart_planned'),
		data: dataPlanned,
	},
	{
		name: i18n.t('cumulative.chart_remainder'),
		data: dataRemainder,
	},
	{
		name: i18n.t('cumulative.chart_excess'),
		data: dataExcess,
	},
]

options.value = {
	chart: {
		type: 'bar',
		stacked: true,
		locales: [apexLocale()],
		defaultLocale: 'ru',
	},
	plotOptions: {
		bar: {
			horizontal: true,
			dataLabels: {
				total: {
					enabled: true,
					offsetX: 10,
					formatter: function (val) {
						return val
					},
				},
			},
		},
	},
	stroke: {
		width: 1,
		colors: ['#fff'],
	},
	xaxis: {
		categories: chartCategories,
		labels: {
			formatter: function (val) {
				return val
			},
		},
		position: 'top',
	},
	yaxis: {
		show: false,
		labels: {
			formatter: function (val) {
				return val
			},
		},
	},
	tooltip: {
		y: {
			formatter: function (val) {
				return val
			},
		},
	},
	fill: {
		opacity: 1,
	},
	legend: {
		position: 'top',
		horizontalAlign: 'left',
		offsetX: 0,
	},
}

function concatCategories(parent, level) {
	const filteredCategories = categories.value
		.filter((category) => category.parent == parent)
		.sort((a, b) => a.index - b.index)

	filteredCategories.forEach((category) => {
		category.level = level
		works.value.push(category)

		concatCategories(category.id, level + 1)
		concatTypes(category, level + 1)
	})
}

function concatTypes(category, level) {
	if (category?.works && category.works.length > 0) {
		category.works
			.sort((a, b) => a.index - b.index)
			.forEach((type) => {
				type.level = level
				works.value.push(type)
			})
	}
}

provide('works', works)
</script>

<template>
	<VCard v-if="works.length > 0">
		<VCardText>
			<ObjectWorksTotal :categories="parentCategories" />

			<VRow>
				<VCol cols="6">
					<ObjectCumulativeWorks />
				</VCol>

				<VCol cols="6">
					<VueApexCharts
						type="bar"
						:height="works.length * 41 + 92"
						:options="options"
						:series="series" />
				</VCol>
			</VRow>
		</VCardText>
	</VCard>

	<EmptyData v-else />
</template>
