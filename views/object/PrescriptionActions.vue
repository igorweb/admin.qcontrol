<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
</script>

<template>
	<ObjectPrescriptionAdd
		:data="data"
		@submit="emit('submit')"
		v-if="checkRole(['pm', 'teamlead']) || data.employee_id == user().id" />
</template>
