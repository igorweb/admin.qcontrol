<script setup>
import { hexToRgb } from '@layouts/utils'
import { useTheme } from 'vuetify'

const i18n = useI18n()
const object = inject('object')

const { data } = await apiIndex('object-stats', {
	defaultFilters: { object_id: object.value.id },
	defaultSort: 'date',
})

const statistics = data.value
const equipment = []
const workers = []
const planned_equipment = []
const planned_workers = []

const dates = []

statistics.forEach((statistic) => {
	equipment.push(statistic.equipment)
	workers.push(statistic.workers)
	planned_equipment.push(statistic.planned_equipment)
	planned_workers.push(statistic.planned_workers)

	const d = Date.parse(statistic.date)
	dates.push(d)
})

const series = [
	{
		name: i18n.t('gpr.workers_quantity'),
		data: workers,
	},
	{
		name: i18n.t('gpr.planned_workers_quantity'),
		data: planned_workers,
	},
	{
		name: i18n.t('gpr.equipments_quantity'),
		data: equipment,
	},
	{
		name: i18n.t('gpr.planned_equipments_quantity'),
		data: planned_equipment,
	},
]

function chartConfig(categories) {
	const vuetifyTheme = useTheme()
	const themeColors = vuetifyTheme.current.value

	const themeDisabledTextColor = `rgba(${hexToRgb(themeColors.colors['on-surface'])},${
		themeColors.variables['disabled-opacity']
	})`
	const themeBorderColor = `rgba(${hexToRgb(String(themeColors.variables['border-color']))},${
		themeColors.variables['border-opacity']
	})`

	return {
		chart: {
			parentHeightOffset: 0,
			zoom: { enabled: false },
			toolbar: { show: false },
		},
		colors: ['#00bad1', '#ff9f43', '#7367f0', '#28c76f'],
		stroke: { curve: 'straight' },
		dataLabels: { enabled: false },
		markers: {
			strokeWidth: 7,
			strokeOpacity: 0.2,
		},
		grid: {
			padding: { top: -10 },
			borderColor: themeBorderColor,
			xaxis: {
				lines: { show: true },
			},
		},
		yaxis: {
			labels: {
				style: { colors: themeDisabledTextColor, fontSize: '0.8125rem' },
			},
		},
		xaxis: {
			type: 'datetime',
			axisBorder: { show: false },
			axisTicks: { color: themeBorderColor },
			crosshairs: {
				stroke: { color: themeBorderColor },
			},
			labels: {
				style: { colors: themeDisabledTextColor, fontSize: '0.8125rem' },
				formatter: function (value, timestamp) {
					return date(timestamp, 'ru-Ru', {
						month: 'numeric',
						day: 'numeric',
					})
				},
			},
			categories,
		},
	}
}
</script>

<template>
	<VueApexCharts type="line" height="400" :options="chartConfig(dates)" :series="series" />
</template>
