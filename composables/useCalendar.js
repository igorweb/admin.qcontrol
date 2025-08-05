import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import listPlugin from '@fullcalendar/list'
import timeGridPlugin from '@fullcalendar/timegrid'
import localeRu from '@fullcalendar/core/locales/ru'

export const useCalendar = (getData, getExtendedProps) => {
	const selectedCalendars = ref([])
	const availableCalendars = ref([])
	const refCalendar = ref()
	const isDrawerActive = ref(false)
	const isLeftSidebarOpen = ref(true)

	const blankEvent = {
		title: '',
		start: '',
		end: '',
		allDay: false,
		extendedProps: getExtendedProps(),
	}

	const event = ref(structuredClone(blankEvent))

	const extractEventDataFromEventApi = (eventApi) => {
		const { id, title, start, end, url, allDay } = eventApi

		return {
			id,
			title,
			start,
			end,
			extendedProps: eventApi._def.extendedProps,
			allDay,
		}
	}

	const checkAll = computed({
		get: () => selectedCalendars.value.length === availableCalendars.value.length,
		set: (val) => {
			if (val) {
				selectedCalendars.value = availableCalendars.value.map((i) => i.value)
			} else if (selectedCalendars.value.length === availableCalendars.value.length) {
				selectedCalendars.value = []
			}
		},
	})

	const getAvailableCalendarsItem = (currentItem) => {
		return availableCalendars.value.filter((item) => {
			if (Array.isArray(currentItem)) {
				return currentItem.includes(item.value)
			} else {
				return item.value == currentItem
			}
		})[0]
	}

	const fetchEvents = async (info, successCallback) => {
		if (!info) return

		const data = await getData(selectedCalendars.value)

		data.map((item) => {
			// item.end = new Date(item.end.setDate(item.end.getDate() + 1))
			return item
		})

		return successCallback(data)
	}

	const calendarApi = ref(null)

	const updateEventInCalendar = (updatedEventData, propsToUpdate, extendedPropsToUpdate) => {
		const existingEvent = calendarApi.value?.getEventById(String(updatedEventData.id))
		if (!existingEvent) {
			console.warn("Can't found event in calendar to update")

			return
		}

		// ---Set event properties except date related
		// Docs: https://fullcalendar.io/docs/Event-setProp
		// dateRelatedProps => ['start', 'end', 'allDay']
		for (let index = 0; index < propsToUpdate.length; index++) {
			const propName = propsToUpdate[index]

			existingEvent.setProp(propName, updatedEventData[propName])
		}

		// --- Set date related props
		// ? Docs: https://fullcalendar.io/docs/Event-setDates
		existingEvent.setDates(updatedEventData.start, updatedEventData.end, {
			allDay: updatedEventData.allDay,
		})

		// --- Set event's extendedProps
		// ? Docs: https://fullcalendar.io/docs/Event-setExtendedProp
		for (let index = 0; index < extendedPropsToUpdate.length; index++) {
			const propName = extendedPropsToUpdate[index]

			existingEvent.setExtendedProp(propName, updatedEventData.extendedProps[propName])
		}
	}

	const removeEventInCalendar = (eventId) => {
		const _event = calendarApi.value?.getEventById(eventId)
		if (_event) _event.remove()
	}

	const refetchEvents = () => {
		calendarApi.value?.refetchEvents()
	}

	watch(
		() => selectedCalendars.value,
		() => refetchEvents()
	)

	const { locale: globalLocale } = useI18n({ useScope: 'global' })

	const calendarOptions = {
		locale: globalLocale.value === 'ru' ? localeRu : null,
		plugins: [dayGridPlugin, interactionPlugin, timeGridPlugin, listPlugin],
		initialView: 'dayGridMonth',
		headerToolbar: {
			start: 'drawerToggler,prev,next title',
			end: 'dayGridMonth,timeGridWeek,timeGridDay,listMonth',
		},
		events: fetchEvents,

		// ❗ We need this to be true because when its false and event is allDay event and end date is same as start data then Full calendar will set end to null
		forceEventDuration: true,

		/*
        Enable dragging and resizing event
        Docs: https://fullcalendar.io/docs/editable
      */
		editable: true,

		/*
        Enable resizing event from start
        Docs: https://fullcalendar.io/docs/eventResizableFromStart
      */
		eventResizableFromStart: true,

		/*
        Automatically scroll the scroll-containers during event drag-and-drop and date selecting
        Docs: https://fullcalendar.io/docs/dragScroll
      */
		dragScroll: true,

		/*
        Max number of events within a given day
        Docs: https://fullcalendar.io/docs/dayMaxEvents
      */
		dayMaxEvents: 2,

		/*
        Determines if day names and week names are clickable
        Docs: https://fullcalendar.io/docs/navLinks
      */
		navLinks: true,
		eventClassNames({ event: calendarEvent }) {
			const colorName = getAvailableCalendarsItem(
				calendarEvent._def.extendedProps.calendar
			)?.color

			return [
				// Background Color
				`bg-light-${colorName} text-${colorName}`,
			]
		},
		eventClick({ event: clickedEvent }) {
			// * Only grab required field otherwise it goes in infinity loop
			// ! Always grab all fields rendered by form (even if it get `undefined`) otherwise due to Vue3/Composition API you might get: "object is not extensible"
			event.value = extractEventDataFromEventApi(clickedEvent)
			isDrawerActive.value = true
		},

		// customButtons
		dateClick(info) {
			event.value = { ...event.value, start: info.date }
			isDrawerActive.value = true
		},

		/*
          Handle event drop (Also include dragged event)
          Docs: https://fullcalendar.io/docs/eventDrop
          We can use `eventDragStop` but it doesn't return updated event so we have to use `eventDrop` which returns updated event
        */
		eventDrop({ event: droppedEvent }) {
			updateEvent(extractEventDataFromEventApi(droppedEvent))
		},

		/*
          Handle event resize
          Docs: https://fullcalendar.io/docs/eventResize
        */
		eventResize({ event: resizedEvent }) {
			if (resizedEvent.start && resizedEvent.end)
				updateEvent(extractEventDataFromEventApi(resizedEvent))
		},
		customButtons: {
			drawerToggler: {
				text: 'calendarDrawerToggler',
				click() {
					isLeftSidebarOpen.value = true
				},
			},
		},
	}

	onMounted(() => {
		calendarApi.value = refCalendar.value.getApi()
	})

	const jumpToDate = (currentDate) => {
		calendarApi.value?.gotoDate(new Date(currentDate))
	}

	watch(isDrawerActive, (val) => {
		if (!val) event.value = structuredClone(blankEvent)
	})

	return {
		refCalendar,
		calendarOptions,
		refetchEvents,
		fetchEvents,
		jumpToDate,
		selectedCalendars,
		availableCalendars,
		checkAll,
		getAvailableCalendarsItem,
		isDrawerActive,
		isLeftSidebarOpen,
		event,
	}
}
