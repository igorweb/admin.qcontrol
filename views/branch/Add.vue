<script setup>
const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			title: null,
			files: null,
			contacts: null,
			coordinator_name: null,
			coordinator_post: null,
		},
	},
})
const isVisible = ref(false)
// const data = cleanRef(props.data)
const emit = defineEmits(['submit'])

const fields = [
	{
		key: 'title',
		type: 'text',
		label: 'branch.title',
		required: true,
	},
	{
		key: 'contacts',
		type: 'text',
		label: 'branch.contacts',
		required: true,
	},
	{
		key: 'coordinator_name',
		type: 'text',
		label: 'branch.coordinator_name',
		required: true,
	},
	{
		key: 'coordinator_post',
		type: 'text',
		label: 'branch.coordinator_post',
		required: true,
	},
	{
		key: 'files',
		type: 'file',
		label: 'branch.logo',
	},
]

let title = 'branch.add_title'
let icon = 'tabler-plus'
let reset = true

if (props.data?.id) {
	title = 'branch.edit_title'
	icon = 'tabler-pencil'
	reset = false
}
</script>

<template>
	<FormDialog
		endpoint="branches"
		:fields="fields"
		:data="data"
		v-model:isVisible="isVisible"
		:iconButton="true"
		:icon="icon"
		:title="$t(title)"
		:reset="reset"
		@submit="emit('submit')">
	</FormDialog>
</template>
