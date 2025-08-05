<script setup>
const props = defineProps(['refreshKey'])
const i18n = useI18n()
const works = inject('works')
const categories = inject('categories')
let series = []
let options = {}
let chartHeight = 0
let dataCompleted = []
let dataFuture = []
let dataOutstending = []
let dataLeft = []
let chartTimeMin = 0
let chartTimeMax = 0

works.value.forEach((work) => {
	let categoryTitle = ''

	if (work?.work_category_id) {
		categoryTitle =
			categories.value.find((item) => {
				return item.id == work.work_category_id
			}).title + ' - '
	}

	const parentId = work?.work_category_id ?? work?.parent ?? 0
	const title = `${categoryTitle} ${work.title} #${parentId}/${work.id}`
	const timeStart = new Date(work.start).getTime()
	const timeEnd = new Date(work.end).getTime()
	const timeNow = new Date().getTime()

	let dateCompleted = [null, null]
	let dateLeft = [null, null]
	let dateFuture = [null, null]
	let dateOutstending = [null, null]

	if (work.real_duration > work.duration) {
		dateCompleted = [timeStart, timeEnd]
		dateOutstending = [timeEnd, timeNow]

		if (timeNow > chartTimeMax) {
			chartTimeMax = new Date(timeNow).toLocaleDateString()
		}
	} else if (!work.real_duration) {
		dateFuture = [timeStart, timeEnd]
	} else if (work.duration > work.real_duration) {
		if (work.completed > 5) {
			const daysLeft = work.duration - work.real_duration
			const timeCompleted = new Date(timeStart - daysLeft * 24 * 60 * 60 * 1000).getTime()

			dateCompleted = [timeStart, timeCompleted]
			dateLeft = [timeCompleted, timeEnd]
		} else {
			dateCompleted = [timeStart, timeEnd]
		}
	} else {
		dateCompleted = [timeStart, timeEnd]
	}

	dataCompleted.push({
		x: title,
		y: dateCompleted,
	})

	dataLeft.push({
		x: title,
		y: dateLeft,
	})

	dataFuture.push({
		x: title,
		y: dateFuture,
	})

	dataOutstending.push({
		x: title,
		y: dateOutstending,
	})

	if (timeStart > chartTimeMin) {
		chartTimeMin = work.start
	}

	if (timeEnd > chartTimeMax) {
		chartTimeMax = work.end
	}
})

if (!chartTimeMax) {
	chartTimeMax = chartTimeMin
}

series = [
	{
		name: i18n.t('gpr.bar_completed'),
		data: dataCompleted,
	},
	{
		name: i18n.t('gpr.bar_left'),
		data: dataLeft,
	},
	{
		name: i18n.t('gpr.bar_future'),
		data: dataFuture,
	},
	{
		name: i18n.t('gpr.bar_outstending'),
		data: dataOutstending,
	},
]

options = {
	chart: {
		type: 'rangeBar',
		locales: [apexLocale()],
		defaultLocale: 'ru',
	},
	plotOptions: {
		bar: {
			horizontal: true,
			rangeBarGroupRows: true,
			dataLabels: {
				total: {
					enabled: true,
					offsetX: 10,
				},
			},
		},
	},
	xaxis: {
		type: 'datetime',
		position: 'top',
		min: chartTimeMin,
		max: chartTimeMax,
	},
	yaxis: {
		show: false,
	},
	stroke: {
		width: 1,
	},
	fill: {
		opacity: 1,
	},
	legend: {
		show: true,
		position: 'top',
		horizontalAlign: 'left',
		offsetX: 0,
		onItemClick: {
			toggleDataSeries: false,
		},
	},
	grid: {
		show: true,
		xaxis: {
			lines: {
				show: true,
			},
		},
		yaxis: {
			lines: {
				show: true,
			},
		},
	},
}

chartHeight = works.value.length * 42 + 80
</script>

<template>
	<VueApexCharts type="rangeBar" :height="chartHeight" :options="options" :series="series" />
</template>
