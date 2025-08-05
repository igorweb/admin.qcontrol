<script setup>
import { useConfigStore } from '@core/stores/config'

const { t } = useI18n()
const object = inject('object')

const { data } = await apiIndex('weathers', {
	defaultFilters: { object_id: object?.value?.id },
	defaultSort: '-date',
	defaultLimit: 6,
})

const weathers = data.value
weathers.sort((a, b) => a.id - b.id)

const configStore = useConfigStore()

function getDay(date) {
	const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'set']
	const index = new Date(date).getDay()

	return t(`day_of_week.${days[index]}`)
}
</script>

<template>
	<VCard style="overflow: auto" v-if="weathers.length > 0">
		<div
			:class="['weather-widget', { 'dark-theme': configStore.theme == 'dark' }]"
			id="weather-widget">
			<div class="week-weather">
				<div class="day-weather" v-for="weather in weathers">
					<div>
						{{ getDay(weather.date) }}
					</div>

					<div class="day">
						{{ weather.date }}
					</div>

					<div class="weather-icon">
						<img :src="weather.icon_path" />
					</div>

					<div class="temperature">{{ weather.params.avg_temp }}°C</div>

					<div class="title">
						{{ weather.title }}
					</div>
				</div>
			</div>
		</div>
	</VCard>
</template>

<style scoped>
.weather-widget {
	--bg-color: #ffffff;
	--text-color: #000000;
	--border-color: #e0e0e0;
	--secondary-text-color: #555555;
	--details-text-color: #777777;
	--shadow-color: rgba(0, 0, 0, 0.1);
}

.weather-widget.dark-theme {
	--bg-color: #2f3349;
	--text-color: #ffffff;
	--border-color: #3a3a3a;
	--secondary-text-color: #bbbbbb;
	--details-text-color: #888888;
	--shadow-color: rgba(0, 0, 0, 0.4);
}

.weather-widget {
	width: 100%;
	background-color: var(--bg-color);
	color: var(--text-color);
	padding: 10px 15px;
}

.week-weather {
	display: flex;
	justify-content: space-between;
	gap: 10px;
}

.weather-widget .day-weather {
	display: flex;
	flex-direction: column;
	align-items: center;
	flex: 1;
	padding: 10px;
	border: 1px solid var(--border-color);
	border-radius: 8px;
}

.weather-widget .day {
	font-weight: bold;
	margin-bottom: 5px;
}

.weather-widget .weather-icon img {
	width: 40px;
	height: 40px;
	margin-bottom: 5px;
}

.weather-widget .temperature {
	font-size: 18px;
	font-weight: bold;
}

.weather-widget .title {
	font-size: 14px;
	color: var(--secondary-text-color);
	text-align: center;
}
</style>
