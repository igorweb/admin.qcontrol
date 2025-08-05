<script setup>
const i18n = useI18n()
const route = useRoute('projects-id')
const currentTab = ref(null)
const { data: project, refresh, error } = await apiShow('projects', route.params.id)
const tabs = [
	{
		title: i18n.t('project.objects'),
		key: 'objects',
	},
	{
		title: i18n.t('project.PUD'),
		key: 'pud',
	},
	{
		title: i18n.t('project.customer'),
		key: 'customer',
	},
	{
		title: i18n.t('project.documents'),
		key: 'documents',
	},
	{
		title: i18n.t('project.employees'),
		key: 'employees',
	},
]
provide('project', project)

if (route.hash) {
	currentTab.value = route.hash.replace('#', '')
}

watch(
	() => currentTab.value,
	() => {
		useRouter().push({ hash: '#' + currentTab.value })
	}
)
</script>

<template>
	<VRow v-if="project">
		<VCol cols="12" md="5" lg="4">
			<VRow>
				<VCol cols="12">
					<ProjectAbout @submit="refresh" />
				</VCol>

				<VCol cols="12">
					<Downloads fileableType="project" :fileableId="project.id" />
				</VCol>
			</VRow>
		</VCol>

		<VCol cols="12" md="7" lg="8">
			<VTabs v-model="currentTab" class="v-tabs-pill">
				<VTab v-for="tab in tabs" :key="tab.key" :value="tab.key">
					<span>{{ tab.title }}</span>
				</VTab>
			</VTabs>

			<VWindow v-model="currentTab" class="mt-6 disable-tab-transition" :touch="false">
				<VWindowItem value="objects">
					<ProjectObjectsTab />
				</VWindowItem>

				<VWindowItem value="pud">
					<ProjectPUDTab />
				</VWindowItem>

				<VWindowItem value="customer">
					<ProjectCustomerTab @submit="refresh" />
				</VWindowItem>

				<VWindowItem value="documents">
					<ProjectDocumentList />
				</VWindowItem>

				<VWindowItem value="employees">
					<ProjectEmployeesTab />
				</VWindowItem>
			</VWindow>
		</VCol>
	</VRow>
</template>
