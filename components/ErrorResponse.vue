<script setup>
const props = defineProps(['error'])
</script>

<template>
	<VCard v-if="error && error?.statusCode">
		<VCardTitle class="text-center">
			{{ $t(`errors.${error?.statusCode}`) }}
		</VCardTitle>
	</VCard>
</template>
