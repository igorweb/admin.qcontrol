<script setup>
const emit = defineEmits(['submit'])
const isVisible = ref(false)
const object = inject('object')
const data = ref({
	copy_object_id: null,
})

const fields = ref([
	{
		key: 'copy_object_id',
		type: 'autocomplete',
		label: 'object.object',
		required: true,
		search: async (title) => {
			if (title.length <= 2) return []

			const { data } = await apiIndex('objects', {
				defaultFilters: {
					title,
					exclude_id: object.value.id,
				},
			})

			const result = data.value.map((item) => {
				return {
					value: item.id,
					title: item.title,
				}
			})

			return result
		},
		items: [],
		multiple: false,
	},
])
</script>

<template>
	<FormDialog
		endpoint="work-categories/copy"
		:fields="fields"
		:data="data"
		:hiddenData="{ object_id: object.id }"
		:buttonText="$t('object.settings_copy_work_types_from_other_object')"
		:title="$t('object.settings_copy_work_types_from_other_object')"
		v-model:isVisible="isVisible"
		@submit="emit('submit')">
	</FormDialog>
</template>
