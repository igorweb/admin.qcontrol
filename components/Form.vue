<script setup>
const emit = defineEmits(['submit', 'update:isVisible', 'update:formData'])
const i18n = useI18n()
const props = defineProps({
	data: {
		type: Object,
		required: true,
	},
	hiddenData: {
		type: Object,
		default: {},
	},
	formData: {
		type: Object,
		default: {},
	},
	fields: {
		type: Array,
	},
	reset: {
		type: Boolean,
		default: false,
	},
	endpoint: {
		type: String,
	},
})
const dataForm = ref({})

props.fields.forEach((field) => {
	dataForm.value[field.key] = props.data[field.key]
})

watch(
	dataForm,
	() => {
		emit('update:formData', dataForm.value)
	},
	{ deep: true }
)

const { formWatch } = useForm()
const { apiError, formErrors, resetFormErrors, hiddenFormErrors } = formWatch(props.fields)

async function submit() {
	if (props.hiddenData) {
		dataForm.value = Object.assign(dataForm.value, props.hiddenData)
	}

	const { error, isError } = await apiCreateOrUpdate(
		props.endpoint,
		dataForm.value,
		props.data?.id
	)

	apiError.value = error.value

	if (!isError.value) {
		emit('submit', toValue(dataForm))
		emit('update:formData', toValue(dataForm))
	}
}

function getLabel(field) {
	return i18n.t(field.label) + (field.required ? ' *' : '')
}
</script>

<template>
	<FormMessage type="error" :message="hiddenFormErrors" />

	<VForm @submit.prevent="submit()">
		<template v-if="fields">
			<VRow>
				<VCol :cols="field.cols ?? 12" v-for="(field, i) in fields" :key="i">
					<AppDateTimePicker
						v-if="field.type == 'date'"
						v-model="dataForm[field.key]"
						:label="getLabel(field)"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />

					<AppSelect
						v-else-if="field.type == 'select'"
						v-bind="field.bind"
						v-model="dataForm[field.key]"
						:label="getLabel(field)"
						:placeholder="field.placeholder ?? $t('form.select_item')"
						:items="field.items"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />

					<Autocomplete
						v-else-if="field.type == 'autocomplete'"
						v-model="dataForm[field.key]"
						:label="getLabel(field)"
						:search="field.search"
						:multiple="field?.multiple"
						v-model:items="field.items"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />

					<AppTextarea
						v-else-if="field.type == 'textarea'"
						v-model="dataForm[field.key]"
						:label="getLabel(field)"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />

					<FormRow v-else-if="field.type == 'editor'" :label="getLabel(field)">
						<Editor
							v-model="dataForm[field.key]"
							:error="formErrors[field.key]"
							:error-messages="formErrors[field.key]" />
					</FormRow>

					<Files
						v-else-if="field.type == 'files'"
						v-model="dataForm[field.key]"
						showSaveButton="false"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />

					<AppTextField
						v-else
						v-model="dataForm[field.key]"
						:label="getLabel(field)"
						:error="formErrors[field.key]"
						:error-messages="formErrors[field.key]" />
				</VCol>
			</VRow>
		</template>

		<slot></slot>

		<VRow>
			<VCol cols="12" class="d-flex justify-end flex-wrap gap-4">
				<VBtn type="submit">
					{{ $t('form.save') }}
				</VBtn>
			</VCol>
		</VRow>
	</VForm>
</template>
