<script setup>
import FullCalendar from '@fullcalendar/vue3'
import { useCalendar } from '@/composables/useCalendar'

const props = defineProps([
	'availableCalendars',
	'selectedCalendars',
	'getData',
	'drawerComponent',
	'getExtendedProps',
	'showAddButton',
	'addButtonText',
	'title',
	'showDescription',
])

const {
	refCalendar,
	calendarOptions,
	refetchEvents,
	jumpToDate,
	selectedCalendars,
	availableCalendars,
	checkAll,
	getAvailableCalendarsItem,
	isDrawerActive,
	isLeftSidebarOpen,
	event,
} = useCalendar(props.getData, props.getExtendedProps)

availableCalendars.value = props.availableCalendars
selectedCalendars.value = props.selectedCalendars

function update(e) {
	refetchEvents(e)
}
</script>

<template>
	<div>
		<VCard :title="title">
			<VLayout style="z-index: 0">
				<VNavigationDrawer
					v-model="isLeftSidebarOpen"
					width="292"
					absolute
					touchless
					location="start"
					class="calendar-add-event-drawer"
					:temporary="$vuetify.display.mdAndDown">
					<div class="py-5 px-5" v-if="showAddButton">
						<VBtn block prepend-icon="tabler-plus" @click="isDrawerActive = true">
							{{ addButtonText ?? $t('calendar.add_button') }}
						</VBtn>
					</div>

					<VDivider />

					<div class="d-flex align-center justify-center pa-2 mb-3">
						<AppDateTimePicker
							:model-value="new Date().toJSON().slice(0, 10)"
							:config="{ inline: true }"
							class="calendar-date-picker"
							@update:modelValue="(e) => jumpToDate(e)" />
					</div>

					<VDivider v-if="showAddButton" />

					<div class="pa-7">
						<div class="d-flex flex-column calendars-checkbox mb-5">
							<VCheckbox v-model="checkAll" :label="$t('calendar.check_all')" />

							<VCheckbox
								v-for="calendar in availableCalendars"
								:key="calendar.value"
								v-model="selectedCalendars"
								:value="calendar.value"
								:color="calendar.color"
								:label="calendar.title" />
						</div>

						<div v-if="showDescription">
							<div v-for="calendar in availableCalendars" class="mb-5">
								{{ calendar.title }} - {{ $t('task.' + calendar.value) }}
							</div>
						</div>
					</div>
				</VNavigationDrawer>

				<VMain>
					<VCard flat>
						<FullCalendar ref="refCalendar" :options="calendarOptions" />
					</VCard>
				</VMain>
			</VLayout>
		</VCard>

		<component
			:is="drawerComponent"
			v-model:isDrawerOpen="isDrawerActive"
			:data="event"
			@update="update"></component>
	</div>
</template>

<style lang="scss">
@use '@core/scss/template/libs/full-calendar';

.calendars-checkbox {
	.v-label {
		color: rgba(var(--v-theme-on-surface), var(--v-high-emphasis-opacity));
		opacity: var(--v-high-emphasis-opacity);
	}
}

.calendar-add-event-drawer {
	&.v-navigation-drawer:not(.v-navigation-drawer--temporary) {
		border-end-start-radius: 0.375rem;
		border-start-start-radius: 0.375rem;
	}
}

.calendar-date-picker {
	display: none;

	+ .flatpickr-input {
		+ .flatpickr-calendar.inline {
			border: none;
			box-shadow: none;

			.flatpickr-months {
				border-block-end: none;
			}
		}
	}

	& ~ .flatpickr-calendar .flatpickr-weekdays {
		margin-block: 0 4px;
	}
}

.v-layout {
	overflow: visible !important;

	.v-card {
		overflow: visible;
	}
}
</style>
