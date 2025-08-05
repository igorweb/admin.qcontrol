<script setup>
const emit = defineEmits(['submit'])
const object = inject('object')
const fields = [
	{
		key: 'employee_id',
		type: 'autocomplete',
		label: 'object.employee',
		search: async (name) => {
			if (name.length <= 2) return []

			const { data } = await apiIndex('employees', {
				defaultFilters: {
					name,
					exclude_object_id: object.value.id,
				},
			})

			const result = data.value.map((item) => ({
				value: item.id,
				title: item.name,
			}))

			return result
		},
		items: [],
		multiple: true,
	},
]
</script>

<template>
	<FormDialog
		:endpoint="'objects/' + object.id + '/employees'"
		:buttonText="$t('object.add_employee')"
		:title="$t('object.add_employee')"
		:fields="fields"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
