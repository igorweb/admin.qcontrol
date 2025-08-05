<script setup>
	const props = defineProps({
		data: {
			type: Object,
			default: () => ({
				name: '',
				coordinator: '',
				contact_person: '',
				address: '',
				contacts: '',
			}),
		},

		show: {
			type: Boolean,
			required: true,
		},
	})

	const data = ref(structuredClone(toRaw(props.data)))

	watch(props, () => {
		data.value = structuredClone(toRaw(props.data))
	})

	const emit = defineEmits(['submit', 'update:show'])

	const onFormSubmit = () => {
		emit('update:show', false)
		emit('submit', data.value)
	}
</script>

<template>
	<VDialog
		:width="$vuetify.display.smAndDown ? 'auto' : 677"
		:model-value="props.show"
		persistent
	>
		<DialogCloseBtn @click="emit('update:show', false)" />

		<VCard class="pa-sm-8 pa-5">
			<VCardTitle class="text-h3 text-center">
				{{ $t('project.edit_project_info') }}
			</VCardTitle>

			<VCardText>
				<VForm class="mt-6" @submit.prevent="onFormSubmit">
					<VRow>
						<VCol cols="12">
							<AppTextField
								v-model="projectData.title"
								:label="$t('project.title')"
							/>
						</VCol>

						<VCol cols="12">
							<AppDateTimePicker
								v-model="projectData.date_start"
								:label="$t('project.date_start_full')"
							/>
						</VCol>

						<VCol cols="12">
							<AppDateTimePicker
								v-model="projectData.date_end"
								:label="$t('project.date_end_full')"
							/>
						</VCol>

						<VCol cols="12">
							<AppDateTimePicker
								v-model="projectData.created_at"
								:label="$t('project.date_created_full')"
							/>
						</VCol>

						<VCol cols="12">
							<AppSelect
								v-model="projectData.branch"
								:items="branches"
								:label="$t('project.branch')"
								:placeholder="$t('form.select_item')"
							/>
						</VCol>

						<VCol cols="12">
							<AppTextarea
								v-model="projectData.description"
								:label="$t('project.description')"
							/>
						</VCol>

						<!-- 👉 Submit and Cancel -->
						<VCol cols="12" class="d-flex flex-wrap justify-center gap-4">
							<VBtn type="submit">
								{{ $t('form.save') }}
							</VBtn>

							<VBtn color="secondary" variant="tonal" @click="onFormReset">
								{{ $t('form.cancel') }}
							</VBtn>
						</VCol>
					</VRow>
				</VForm>
			</VCardText>
		</VCard>
	</VDialog>
</template>
