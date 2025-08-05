<script setup>
	const i18n = useI18n()
	const route = useRoute('objects-id')
	const { data: object, refresh } = await apiShow('objects', route.params.id)
	const tabs = [
		{
			title: i18n.t('object.object'),
			key: 'object',
			roles: ['pm', 'teamlead', 'supervision'],
		},
		{
			title: i18n.t('object.gpr'),
			key: 'gpr',
			roles: ['pm', 'teamlead', 'supervision'],
		},
		{
			title: i18n.t('object.prescriptions'),
			key: 'prescriptions',
			roles: ['pm', 'teamlead', 'supervision'],
		},
		{
			title: i18n.t('object.reports'),
			key: 'reports',
			roles: ['pm', 'teamlead', 'supervision'],
		},
		{
			title: i18n.t('object.tasks'),
			key: 'tasks',
			roles: ['pm', 'teamlead'],
		},
		{
			title: i18n.t('object.documents'),
			key: 'documents',
			roles: ['pm', 'teamlead'],
		},
		{
			title: i18n.t('object.avr'),
			key: 'avr',
			roles: ['pm', 'teamlead'],
		},
		{
			title: i18n.t('object.cumulative'),
			key: 'cumulative',
			roles: ['pm', 'teamlead'],
		},
		{
			title: i18n.t('object.checklists'),
			key: 'checklist',
			roles: ['pm', 'teamlead', 'supervision'],
		},
		{
			title: i18n.t('object.settings'),
			key: 'settings',
			roles: [],
		},
	]
	const currentTab = ref(null)

	provide('object', object)

	if (route.hash) {
		currentTab.value = route.hash.replace('#', '')
	}

	watch(
		() => currentTab.value,
		() => {
			useRouter().push({ hash: '#' + currentTab.value })
		}
	)

	const refreshKeyGpr = ref(0)
	const refreshKeyCumulative = ref(0)

	function clickTab(key) {
		if (key == 'cumulative') {
			refreshKeyCumulative.value = currentTime()
		} else if (key == 'gpr') {
			refreshKeyGpr.value = currentTime()
			// window.location = `/objects/${object.value.id}#gpr`
			// window.location.reload()
		}
	}
</script>

<template>
	<div v-if="object">
		<VTabs v-model="currentTab" class="v-tabs-pill">
			<template v-for="tab in tabs" :key="tab.key">
				<VTab v-if="checkRole(tab.roles)" :value="tab.key" @click="clickTab(tab.key)">
					<span>{{ tab.title }}</span>
				</VTab>
			</template>
		</VTabs>

		<VWindow v-model="currentTab" class="mt-6 disable-tab-transition" :touch="false">
			<VWindowItem value="object" v-if="checkRole(tabs[0].roles)">
				<ObjectTab @submit="refresh()" />
			</VWindowItem>

			<VWindowItem value="gpr">
				<ObjectGpr :key="refreshKeyGpr" />
			</VWindowItem>

			<VWindowItem value="prescriptions">
				<ObjectPrescriptions />
			</VWindowItem>

			<VWindowItem value="reports">
				<ObjectReports />
			</VWindowItem>

			<VWindowItem value="tasks">
				<EmployeeTasks />
			</VWindowItem>

			<VWindowItem value="documents">
				<ObjectDocuments />
			</VWindowItem>

			<VWindowItem value="avr">
				<ObjectAvr />
			</VWindowItem>

			<VWindowItem value="cumulative">
				<ObjectCumulative :key="refreshKeyCumulative" />
			</VWindowItem>

			<VWindowItem value="checklist">
				<ObjectChecklist />
			</VWindowItem>

			<VWindowItem value="settings">
				<ObjectSettings />
			</VWindowItem>
		</VWindow>
	</div>

	<VCard v-else>
		<VCardTitle class="text-center">
			{{ $t('app.data_not_found') }}
		</VCardTitle>
	</VCard>
</template>
