<script setup>
const emit = defineEmits(['submit'])
const project = inject('project')
const fields = [
	{
		key: 'employee_id',
		type: 'autocomplete',
		label: 'project.employees',
		search: async (name) => {
			if (name.length <= 2) return []

			const { data } = await apiIndex('employees', {
				defaultFilters: {
					name,
					exclude_project_id: project.value.id,
					role: 'pm,teamlead',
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
		:endpoint="`projects/${project.id}/employees`"
		:buttonText="$t('project.add_employee')"
		:title="$t('project.add_employee')"
		:fields="fields"
		@submit="(e) => emit('submit', e)">
	</FormDialog>
</template>
