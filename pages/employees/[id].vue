<script setup>
const i18n = useI18n()
const currentTab = ref(null)
const route = useRoute('objects-id')
const { data: employee, refresh } = await apiShow('employees', route.params.id)
const tabs = [
	{
		icon: 'tabler-building-arch',
		title: i18n.t('employee.projects'),
	},
	{
		icon: 'tabler-building-arch',
		title: i18n.t('employee.objects'),
	},
	{
		icon: 'tabler-calendar-time',
		title: i18n.t('employee.timesheet'),
	},
	{
		icon: 'tabler-calendar-check',
		title: i18n.t('employee.tasks'),
	},
]

provide('employee', employee)
</script>

<template>
	<VRow v-if="employee">
		<VCol cols="12" md="5" lg="4">
			<VRow>
				<VCol cols="12">
					<EmployeeAbout @submit="refresh" />
				</VCol>

				<VCol cols="12">
					<Downloads fileableType="employee" :fileableId="employee.id" />
				</VCol>
			</VRow>
		</VCol>

		<VCol cols="12" md="7" lg="8">
			<VTabs v-model="currentTab" class="v-tabs-pill">
				<VTab v-for="tab in tabs" :key="tab.icon">
					<span>{{ tab.title }}</span>
				</VTab>
			</VTabs>

			<VWindow v-model="currentTab" class="mt-6 disable-tab-transition" :touch="false">
				<VWindowItem>
					<ProjectList />
				</VWindowItem>

				<VWindowItem>
					<ObjectList
						:isAddButton="false"
						:isSearch="false"
						:defaultFilters="{ 'employees.id': employee.id }" />
				</VWindowItem>

				<VWindowItem>
					<EmployeeTimesheet />
				</VWindowItem>

				<VWindowItem>
					<EmployeeTasks />
				</VWindowItem>
			</VWindow>
		</VCol>
	</VRow>

	<VCard v-else>
		<VCardTitle class="text-center">
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
