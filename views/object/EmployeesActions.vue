<script setup>
const object = inject('object')
const props = defineProps({
	data: {
		type: Object,
	},
})
const emit = defineEmits(['submit'])

const { destroyItem } = useForm()

async function destroy() {
	const result = await destroyItem('objects/' + object.value.id + '/employees', props.data.id)

	if (result) {
		emit('submit', result)
	}
}
</script>

<template>
	<div class="text-center">
		<ConfirmDialog
			button-icon="tabler-trash"
			:data="data"
			buttonClass="float-none"
			:text="$t('table.confirm_delete')"
			@confirm="destroy()" />
	</div>
</template>
