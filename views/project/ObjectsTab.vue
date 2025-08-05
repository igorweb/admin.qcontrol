<script setup>
const project = inject('project')
const defaultFilters = {
	project_id: project.value.id,
}
</script>

<template>
	<VRow>
		<VCol cols="12">
			<ObjectList :isAddButton="true" :isSearch="true" :defaultFilters="defaultFilters" />
		</VCol>

		<VCol cols="12">
			<ProjectEmployees />
		</VCol>
	</VRow>
</template>
