<script setup>
import { VCol } from 'vuetify/components'

const i18n = useI18n()
const emit = defineEmits(['submit', 'update:isVisible', 'update:formData'])
const props = defineProps({
	data: {
		type: Object,
		default: {},
	},
	formData: {
		type: Object,
		default: {},
	},
	formDisabled: {
		type: Boolean,
		default: false,
	},
	hiddenData: {
		type: Object,
		default: {},
	},
	title: {
		type: String,
	},
	width: {
		type: [String, Number],
		default: 800,
	},
	isVisible: {
		type: Boolean,
		default: false,
	},
	buttonText: {
		type: String,
		default: null,
	},
	fields: {
		type: Array,
		default: [],
	},
	iconButton: {
		type: Boolean,
		default: false,
	},
	icon: {
		type: String,
	},
	reset: {
		type: Boolean,
		default: null,
	},
	endpoint: {
		type: String,
	},
	binds: {
		type: Object,
		default: {},
	},
})
const refForm = ref()
const propsDataValue = toValue(props.data)
const dataForm = ref({})
const isVisible = ref(props.isVisible)
const formFields = props.fields ? props.fields.filter((field) => !field?.hidden) : []

watch(
	dataForm,
	() => {
		emit('update:formData', dataForm.value)
	},
	{ deep: true }
)

props.fields.forEach((field) => {
	dataForm.value[field.key] = propsDataValue[field.key]
})

const dataFormId = propsDataValue?.id

let buttonText = props.buttonText
if (!buttonText) {
	buttonText = dataFormId ? 'dialog.edit_button' : 'dialog.add_button'
}

const { formWatch } = useForm()
const { apiError, formErrors, resetFormErrors, hiddenFormErrors } = formWatch(props.fields)

let reset = props.reset
if (reset === null) {
	reset = props.data?.id ? false : true
}

watch(isVisible, () => {
	emit('update:isVisible', isVisible.value)

	if (!isVisible.value) {
		nextTick(() => {
			resetFormErrors()
			if (reset) {
				refForm.value.reset()
			}
		})
	}
})

const getLabel = (field) => {
	return i18n.t(field.label) + (field.required ? ' *' : '')
}

const formDisabled = ref(props.formDisabled)

async function submitForm() {
	formDisabled.value = true

	if (props.hiddenData) {
		dataForm.value = Object.assign(dataForm.value, props.hiddenData)
	}

	const { error, isError, response } = await apiCreateOrUpdate(
		props.endpoint,
		dataForm.value,
		dataFormId
	)

	apiError.value = error.value

	if (!isError.value) {
		emit('submit', toValue(response))
		emit('update:formData', toValue(dataForm))
		isVisible.value = false
	}

	formDisabled.value = false
}
</script>

<template>
	<IconBtn v-if="iconButton" @click="isVisible = true">
		<VIcon :icon="icon" />
	</IconBtn>

	<VBtn v-else @click="isVisible = true"> {{ $t(buttonText) }} </VBtn>

	<VDialog v-model="isVisible" :width="width" persistent>
		<DialogCloseBtn @click="isVisible = false" />

		<VCard :title="title ?? $t('dialog.edit_title')">
			<VCardText>
				<FormMessage type="error" :message="hiddenFormErrors" />

				<VForm @submit.prevent="submitForm()" ref="refForm" :disabled="formDisabled">
					<VRow>
						<template
							:cols="field.cols ?? 12"
							v-for="(field, i) in formFields"
							:key="i">
							<VCol cols="12" v-if="field.type == 'date'" v-bind="binds[field.key]">
								<AppDateTimePicker
									v-model="dataForm[field.key]"
									:options="field?.options ?? null"
									:label="getLabel(field)"
									v-bind="field.bind"
									:error="formErrors[field.key]"
									:error-messages="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'select'"
								v-bind="binds[field.key] ?? field.bind">
								<AppSelect
									v-model="dataForm[field.key]"
									:label="getLabel(field)"
									:placeholder="field.placeholder ?? $t('form.select_item')"
									:items="field.items"
									v-bind="field.bind"
									:error="formErrors[field.key]"
									:error-messages="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'autocomplete'"
								v-bind="binds[field.key] ?? field.bind">
								<Autocomplete
									:label="getLabel(field)"
									:search="field.search"
									:multiple="field?.multiple"
									v-model:items="field.items"
									v-model="dataForm[field.key]"
									v-bind="field.bind"
									:error="formErrors[field.key]"
									:error-messages="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'textarea'"
								v-bind="binds[field.key] ?? field.bind">
								<AppTextarea
									v-model="dataForm[field.key]"
									:label="getLabel(field)"
									v-bind="field.bind"
									:error="formErrors[field.key]"
									:error-messages="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'files'"
								v-bind="binds[field.key] ?? field.bind">
								<Files
									v-model="dataForm[field.key]"
									:items="data[field.key]"
									showSaveButton="false"
									:error="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'fileList'"
								v-bind="binds[field.key] ?? field.bind">
								<FileList
									v-model="dataForm.files_data"
									:items="data.files"
									showSaveButton="false"
									:errors="formErrors"
									@delete="(e) => (dataForm.files_delete = e)" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'file'"
								v-bind="binds[field.key] ?? field.bind">
								<File
									v-model="dataForm[field.key]"
									:data="data[field.key]"
									:label="getLabel(field)"
									:error="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'checkbox'"
								v-bind="binds[field.key] ?? field.bind">
								<Checkbox
									v-model="dataForm[field.key]"
									v-bind="field.bind"
									:label="getLabel(field)"
									:error="formErrors[field.key]" />
							</VCol>

							<VCol
								cols="12"
								v-else-if="field.type == 'fields'"
								v-bind="binds[field.key] ?? field.bind">
								<Fields
									v-model="dataForm[field.key]"
									:placeholder="field.placeholder ?? null"
									:type="field.inputType ?? null"
									:label="getLabel(field)"
									:error="formErrors[field.key]" />
							</VCol>

							<VCol cols="12" v-else v-bind="binds[field.key] ?? field.bind">
								<AppTextField
									v-model="dataForm[field.key]"
									:label="getLabel(field)"
									v-bind="field.bind"
									:error="formErrors[field.key]"
									:error-messages="formErrors[field.key]" />
							</VCol>
						</template>
					</VRow>

					<slot :formErrors :dataForm></slot>

					<VRow>
						<VCol cols="12" class="d-flex justify-end flex-wrap gap-4">
							<VBtn color="secondary" variant="tonal" @click="isVisible = false">
								{{ $t('dialog.cancel') }}
							</VBtn>

							<VBtn type="submit" :disabled="formDisabled">
								{{ $t('dialog.save') }}
							</VBtn>
						</VCol>
					</VRow>
				</VForm>
			</VCardText>
		</VCard>
	</VDialog>
</template>
