<script setup>
const emit = defineEmits(['submit'])
const props = defineProps(['data', 'buttonVariant'])
const snackbar = inject('snackbar')

async function submit() {
	if (!checkRole(['pm', 'teamlead'])) {
		return
	}

	const status = props.data.status == 'accepted' ? 'new' : 'accepted'

	const { handleFormResponse } = useForm(snackbar)

	const { error, isError } = await apiCreateOrUpdate('reports', { status }, props.data.id)

	handleFormResponse(error.value)

	if (!isError.value) {
		emit('submit')
	}
}
</script>

<template>
	<VBtn v-if="buttonVariant === 'text'" @click="submit()" :disabled="data.status === 'accepted'">
		{{ $t('report.accept') }}
	</VBtn>

	<IconBtn v-else @click="submit()" :color="data.status == 'accepted' ? 'success' : null">
		<VIcon icon="tabler-check" />
	</IconBtn>
</template>
