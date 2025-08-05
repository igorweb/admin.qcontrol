<script setup>
	const props = defineProps({
		title: {
			type: String,
		},
		text: {
			type: String,
		},
		buttonText: {
			type: String,
		},
		buttonVariant: {
			default: 'text',
			type: String,
		},
		buttonColor: {
			default: 'default',
			type: String,
		},
		buttonSize: {
			default: 'small',
			type: String,
		},
		buttonIcon: {
			default: 'tabler-trash',
			type: String,
		},
		confirmButtonText: {
			type: String,
		},
		cancelButtonText: {
			type: String,
		},
		data: {
			type: Object,
		},
		buttonClass: {
			type: String,
			default: 'float-right',
		},
	})

	const emit = defineEmits(['confirm'])

	const isDialogVisible = ref(false)

	const clickConfirm = () => {
		isDialogVisible.value = false
		emit('confirm', props.data)
	}
</script>

<template>
	<VDialog v-model="isDialogVisible" persistent class="v-dialog-sm">
		<template #activator="{ props }">
			<VBtn
				v-if="buttonText"
				:class="buttonClass"
				:variant="buttonVariant"
				:color="buttonColor"
				v-bind="props">
				{{ buttonText }}
			</VBtn>

			<IconBtn v-else :class="buttonClass" v-bind="props">
				<VIcon :icon="buttonIcon" />
			</IconBtn>
		</template>

		<DialogCloseBtn @click="isDialogVisible = !isDialogVisible" />

		<VCard :title="title">
			<VCardText>
				{{ text ?? $t('dialog.text') }}
			</VCardText>

			<VCardText class="d-flex justify-end gap-3 flex-wrap">
				<VBtn color="secondary" variant="tonal" @click="isDialogVisible = false">
					{{ cancelButtonText ?? $t('dialog.cancel_button_text') }}
				</VBtn>

				<VBtn @click="clickConfirm()">
					{{ confirmButtonText ?? $t('dialog.confirm_button_text') }}
				</VBtn>
			</VCardText>
		</VCard>
	</VDialog>
</template>
