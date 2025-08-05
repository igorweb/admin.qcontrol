<script setup>
	import { hexToRgb } from '@layouts/utils'
	import { useTheme } from 'vuetify'
	import { getAreaChartSplineConfig } from '@core/libs/apex-chart/apexCharConfig'

	const i18n = useI18n()
	const props = defineProps(['categories', 'series', 'colors'])

	const chartConfig = () => {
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
			colors: props.colors,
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
				categories: props.categories,
			},
		}
	}
</script>

<template>
	<VueApexCharts type="line" height="400" :options="chartConfig()" :series="props.series" />
</template>
