<script setup>
const i18n = useI18n()
const currentTab = ref(null)
const { data: employee } = await apiShow('employees', user().id)
const tabs = [
	{
		icon: 'tabler-building-arch',
		title: i18n.t('employee.projects'),
		roles: ['pm', 'teamlead'],
	},
	{
		icon: 'tabler-building-arch',
		title: i18n.t('employee.objects'),
		roles: ['pm', 'teamlead', 'supervision'],
	},
	{
		icon: 'tabler-calendar-time',
		title: i18n.t('employee.timesheet'),
		roles: ['pm', 'teamlead'],
	},
	{
		icon: 'tabler-calendar-check',
		title: i18n.t('employee.tasks'),
		roles: ['pm', 'teamlead'],
	},
]

provide('employee', employee)
</script>

<template>
	<VRow v-if="employee">
		<VCol cols="12" md="5" lg="4">
			<VRow>
				<VCol cols="12">
					<ProfileAbout :data="employee" />
				</VCol>

				<VCol cols="12">
					<Downloads
						fileableType="employee"
						:fileableId="employee.id"
						v-if="checkRole(['admin', 'pm', 'teamlead'])" />

					<DownloadList fileableType="employee" :fileableId="employee.id" v-else />
				</VCol>
			</VRow>
		</VCol>

		<VCol cols="12" md="7" lg="8">
			<VTabs v-model="currentTab" class="v-tabs-pill">
				<template v-for="tab in tabs" :key="tab.icon">
					<VTab v-if="checkRole(tab.roles)" :value="tab.key">
						<span>{{ tab.title }}</span>
					</VTab>
				</template>
			</VTabs>

			<VWindow v-model="currentTab" class="mt-6 disable-tab-transition" :touch="false">
				<VWindowItem v-if="checkRole(tabs[0].roles)">
					<ProjectList :isAddButton="false" />
				</VWindowItem>

				<VWindowItem>
					<ObjectList
						:defaultFilters="{ 'employees.id': employee.id }"
						:isAddButton="false" />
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
