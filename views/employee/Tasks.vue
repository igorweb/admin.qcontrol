<script setup>
const props = defineProps({
	title: {
		type: String,
	},
})
const object = inject('object')
const employee = inject('employee')
const EmployeeTaskAdd = resolveComponent('EmployeeTaskAdd')
const types = structuredClone(settings().employee.task.types).map((item) => {
	item.value = 'type:' + item.value.replace('type:', '')
	return item
})
const statuses = structuredClone(settings().employee.task.statuses).map((item) => {
	item.value = 'status:' + item.value.replace('status:', '')
	return item
})
const availableCalendars = types.concat(statuses)
const selectedCalendars = availableCalendars.map((item) => item.value)
const defaultExtendedProps = {
	id: null,
	calendar: null,
	title: '',
	created_at: null,
	date_complete: null,
	type: null,
	status: null,
	level: null,
	description: null,
	result: null,
	object_id: toValue(object)?.id ?? null,
	employee_id: toValue(employee)?.id ?? null,
	files: null,
}

const getData = async (selectedItems) => {
	const defaultFilters = {}

	const employeeId = toValue(employee)?.id
	if (employeeId) {
		defaultFilters['employee_id'] = employeeId
	}
	const objectId = toValue(object)?.id
	if (objectId) {
		defaultFilters['object_id'] = objectId
	}

	const { data: tasks } = await apiIndex('tasks', {
		defaultFilters,
		defaultLimit: 1000,
	})

	const resultTasks = []

	tasks.value.forEach((task) => {
		if (
			!selectedItems.includes('type:' + task.type) &&
			!selectedItems.includes('status:' + task.status)
		) {
			return
		}

		if (task.type == 'everyweek') {
			getDatesOfWeek(task.date_start, task.date_complete).forEach((date) => {
				resultTasks.push({
					task,
					start: date,
					end: date,
				})
			})
		} else if (task.type == 'everymonth') {
			getDatesOfMonth(task.date_start, task.date_complete).forEach((date) => {
				resultTasks.push({
					task,
					start: date,
					end: date,
				})
			})
		} else {
			resultTasks.push({
				task,
				start: new Date(task.date_start),
				end: new Date(task.date_complete),
			})
		}
	})

	const data = []

	resultTasks.forEach((date) => {
		data.push({
			id: date.task.id,
			title: date.task.title,
			start: date.start,
			end: date.end,
			allDay: true,
			extendedProps: getExtendedProps(date.task),
		})
	})

	return data
}

const getDatesOfWeek = (startDate, endDate) => {
	const start = new Date(startDate)
	const end = new Date(endDate)
	const dates = []

	// Get the target weekday (0 for Sunday, 1 for Monday, etc.)
	const targetWeekday = start.getDay()

	// Loop through each week from startDate to endDate
	while (start <= end) {
		// Create a new date with the same weekday
		const newDate = new Date(start)

		// Check if the new date is within the range
		if (newDate <= end) {
			dates.push(new Date(newDate))
		}

		// Move to the same day of the next week
		start.setDate(start.getDate() + 7)
	}

	return dates
}

const getDatesOfMonth = (startDate, endDate) => {
	const start = new Date(startDate)
	const end = new Date(endDate)
	const dates = []

	// Extract the day of the month from the startDate
	const targetDay = start.getDate()

	// Loop through each month from startDate to endDate
	while (start <= end) {
		// Create a new date with the same day of the month
		const newDate = new Date(start.getFullYear(), start.getMonth(), targetDay)

		// Check if the new date is within the range
		if (newDate <= end) {
			dates.push(newDate)
		}

		// Move to the next month
		start.setMonth(start.getMonth() + 1)
	}

	return dates
}

const getExtendedProps = (item = null) => {
	let calendar = []

	if (item?.type) {
		calendar.push('type:' + item.type)
	}

	if (item?.status) {
		calendar.push('status:' + item.status)
	}

	if (calendar.length == 0) {
		calendar = undefined
	}

	if (!item) {
		item = defaultExtendedProps
	}

	return Object.assign({ calendar }, item)
}
const showAddButton = checkRole(['admin', 'pm', 'teamlead'])
</script>

<template>
	<Calendar
		:title="title"
		:getData="getData"
		:getExtendedProps="getExtendedProps"
		:availableCalendars="availableCalendars"
		:selectedCalendars="selectedCalendars"
		:drawerComponent="EmployeeTaskAdd"
		:showAddButton="showAddButton" />
</template>
