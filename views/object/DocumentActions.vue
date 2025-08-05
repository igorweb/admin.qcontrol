<script setup>
const props = defineProps(['data'])
</script>

<template>
	<div class="d-flex">
		<VBtn
			variant="text"
			target="_blank"
			icon="tabler-eye"
			color="#5c5967"
			:to="{ name: 'objects-documents-preview-id', params: { id: props.data.id } }" />

		<VBtn
			variant="text"
			icon="tabler-pencil"
			color="#5c5967"
			:to="{ name: 'objects-documents-id', params: { id: props.data.id } }" />
	</div>
</template>
