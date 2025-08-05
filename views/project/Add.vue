<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data'])
const fields = [
	{
		key: 'title',
		type: 'text',
		label: 'project.title',
		required: true,
	},
	{
		key: 'contract',
		type: 'text',
		label: 'project.contract',
		required: true,
	},
	{
		key: 'date_start',
		type: 'date',
		label: 'project.date_start_full',
		required: true,
	},
	{
		key: 'date_end',
		type: 'date',
		label: 'project.date_end_full',
		required: true,
	},
	{
		key: 'created_at',
		type: 'date',
		label: 'project.date_created_full',
	},
	{
		key: 'description',
		type: 'textarea',
		label: 'project.description',
	},
	{
		key: 'methodology',
		type: 'textarea',
		label: 'project.methodology',
	},
	{
		key: 'technical_plan',
		type: 'textarea',
		label: 'project.technical_plan',
	},
	{
		key: 'team_distribution',
		type: 'textarea',
		label: 'project.team_distribution',
	},
	{
		key: 'social_standarts',
		type: 'textarea',
		label: 'project.social_standarts',
	},
	{
		key: 'safety',
		type: 'textarea',
		label: 'project.safety',
	},
	{
		key: 'img',
		type: 'file',
		label: 'project.img',
	},
]
const isVisible = ref(false)
</script>

<template>
	<FormDialog
		endpoint="projects"
		:data="data"
		v-model:isVisible="isVisible"
		:fields="fields"
		:hiddenData="{ branch_id: branch().id }"
		@submit="(e) => emit('submit', e)"
		:width="800" />
</template>
