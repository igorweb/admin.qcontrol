<script setup>
const props = defineProps(['message', 'type'])
const classValue = props.type == 'success' ? 'text-success' : 'text-error'
</script>

<template>
	<VMessages :active="message" :messages="message" :class="classValue" style="opacity: 1" />
</template>
