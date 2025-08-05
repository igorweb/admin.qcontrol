<script setup>
	const props = defineProps({
		title: {
			type: String,
		},
		subtitle: {
			type: String,
		},
		to: {
			type: Object,
		},
	})
</script>

<template>
	<div class="d-flex flex-wrap gap-y-4 mb-6">
		<VBtn
			v-if="to"
			icon="tabler-arrow-narrow-left"
			variant="tonal"
			rounded
			density="comfortable"
			color="secondary"
			:to="to"
			class="mr-2" />

		<div class="d-flex gap-2 align-center mb-2 flex-wrap">
			<h4 class="text-h4 font-weight-medium">
				{{ title }}
			</h4>
		</div>

		<div v-if="subtitle">
			<span class="text-body-1">
				{{ subtitle }}
			</span>
		</div>
	</div>
</template>
