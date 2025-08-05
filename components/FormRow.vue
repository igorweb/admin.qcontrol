<script setup>
	const props = defineProps(['label'])
</script>

<template>
	<div class="app-text-field flex-grow-1">
		<VLabel v-if="label" class="mb-1 text-body-2 text-high-emphasis" :text="label" />

		<slot></slot>
	</div>
</template>
