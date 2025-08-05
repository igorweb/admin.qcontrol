<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			name: null,
			role: null,
			login: null,
			phone: null,
			email: null,
			password: null,
			post: null,
			main_specialist: false,
		},
	},
})
const isVisible = ref(false)
const fields = [
	{
		key: 'name',
		type: 'text',
		label: 'employee.name',
		required: true,
	},
	{
		key: 'role',
		type: 'select',
		label: 'employee.role',
		items: settings().employee.roles,
		required: true,
	},
	{
		key: 'post',
		type: 'text',
		label: 'employee.post',
		required: true,
	},
	{
		key: 'main_specialist',
		type: 'checkbox',
		label: 'employee.main_specialist',
	},
	{
		key: 'phone',
		type: 'text',
		label: 'employee.phone',
		required: true,
	},
	{
		key: 'email',
		type: 'text',
		label: 'employee.email',
		required: true,
	},
	{
		key: 'login',
		type: 'text',
		label: 'employee.login',
	},
	{
		key: 'password',
		type: 'text',
		label: 'employee.password',
	},
]
const buttonText = props.data?.id ? 'employee.edit_button' : 'employee.add_button'
const title = props.data?.id ? 'employee.edit_title' : 'employee.add_title'
</script>

<template>
	<FormDialog
		endpoint="employees"
		:hiddenData="{ branch_id: branch().id }"
		:buttonText="$t(buttonText)"
		:title="$t(title)"
		:fields="fields"
		:data="data"
		v-model:isVisible="isVisible"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
