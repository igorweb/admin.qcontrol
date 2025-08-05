<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
	},
})
const isVisible = ref(false)
const fields = [
	{
		key: 'password',
		type: 'text',
		label: 'employee.password',
	},
]
</script>

<template>
	<FormDialog
		endpoint="employees"
		:data="data"
		:fields="fields"
		v-model:isVisible="isVisible"
		:buttonText="$t('profile.edit_button')"
		:title="$t('profile.edit_title')"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
