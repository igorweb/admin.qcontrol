<script setup>
const { t } = useI18n()
const employee = inject('employee')
const EmployeeTimesheetInfo = resolveComponent('EmployeeTimesheetInfo')
const availableCalendars = settings().employee.timesheets.map((item) => {
	item.title = t('timesheets.' + item.value)
	return item
})
const selectedCalendars = availableCalendars.map((item) => item.value)

const { data } = await apiIndex('timesheets', {
	defaultFilters: {
		employee_id: employee.value.id,
	},
	defaultLimit: 1000,
})

const getData = (selectedValues) => {
	return data.value
		.filter((item) => {
			if (selectedValues.includes(item.value)) {
				return item
			}
		})
		.map((item) => {
			return {
				id: item.id,
				title: settings().employee.timesheets.filter((type) => item.value == type.value)[0]
					?.title,
				start: new Date(item.date),
				allDay: 1,
				extendedProps: getExtendedProps(item),
			}
		})
}

const getExtendedProps = (item = null) => {
	return {
		calendar: item?.value ?? undefined,
	}
}
</script>

<template>
	<Calendar
		:getData="getData"
		:getExtendedProps="getExtendedProps"
		:availableCalendars="availableCalendars"
		:selectedCalendars="selectedCalendars"
		:drawerComponent="EmployeeTimesheetInfo"
		showDescription="true" />
</template>
