<script setup>
const project = inject('project')
const defaultFilters = {
	status: 'done',
	project_id: project.value.id,
}
</script>

<template>
	<ObjectList :isSearch="true" :defaultFilters="defaultFilters" :isAddButton="false" />
</template>
