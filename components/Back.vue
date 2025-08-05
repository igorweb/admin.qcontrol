<script setup>
const props = defineProps(['to'])
</script>

<template>
	<VBtn
		v-if="to"
		icon="tabler-arrow-narrow-left"
		variant="tonal"
		rounded
		density="comfortable"
		color="secondary"
		:to="to"
		class="mr-2" />
</template>
