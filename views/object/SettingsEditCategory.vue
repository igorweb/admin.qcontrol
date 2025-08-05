<script setup>
	const i18n = useI18n()
	const props = defineProps(['data'])
	const emit = defineEmits(['submit'])
	const isVisible = ref(false)
	const data = ref(props.data)

	const submit = () => {
		isVisible.value = false

		console.log('Edit category', data.value)

		emit('Edit category', data.value)
	}

	const fields = ref([
		{
			key: 'title',
			type: 'text',
			label: 'object.settings_work_title',
			required: true,
		},
		{
			key: 'start',
			type: 'date',
			label: 'object.settings_work_start',
		},
		{
			key: 'duration',
			type: 'text',
			label: 'object.settings_work_duration',
		},
		{
			key: 'planned_workers',
			type: 'text',
			label: 'object.settings_planned_workers',
		},
	])
</script>

<template>
	<FormDialog
		:iconButton="true"
		icon="tabler-pencil"
		:title="$t('object.settings_edit_category')"
		:fields="fields"
		:data="data"
		v-model:isVisible="isVisible"
		@submit="submit()" />
</template>
