<script setup>
import { PerfectScrollbar } from 'vue3-perfect-scrollbar'

const props = defineProps({
	isDrawerOpen: {
		type: Boolean,
		required: true,
	},
	data: {
		type: Object,
		required: true,
	},
})
const isVisible = ref(false)
const emit = defineEmits(['update:isDrawerOpen', 'update'])
const data = ref(null)
const refForm = ref()
const _settings = settings().employee
const objects = ref([])
const employees = ref([])
const object = inject('object')
const employee = inject('employee')

watch(
	() => props.data.extendedProps.object,
	() => {
		objects.value.push(props.data.extendedProps.object)
	},
	{ once: true }
)

watch(
	() => props.data.extendedProps.employee,
	() => {
		employees.value.push(props.data.extendedProps.employee)
	},
	{ once: true }
)

if (object?.value?.id) {
	objects.value = [object.value]
}

const searchObject = async (string) => {
	if (string.length <= 2) return
	const { data: apiObjects } = await apiIndex('objects', {
		defaultFilters: {
			title: string,
		},
	})
	objects.value = apiObjects.value
}

const searchEmployee = async (string) => {
	if (string.length <= 2) return

	const defaultFilters = {
		name: string,
	}

	if (toValue(object)?.id) {
		defaultFilters['objects.id'] = toValue(object).id
	}

	const { data: apiEmployees } = await apiIndex('employees', { defaultFilters })

	employees.value = apiEmployees.value
}

const fields = []
for (const itemKey in props.data.extendedProps) {
	fields.push({ key: itemKey })
}

const { formWatch } = useForm()
const { apiError, formErrors, resetFormErrors } = formWatch(fields)

watch(
	() => props.data.extendedProps,
	() => {
		data.value = JSON.parse(JSON.stringify(props.data.extendedProps))
	},
	{
		deep: true,
		immediate: true,
	}
)

watch(
	() => props.isDrawerOpen,
	() => {
		isVisible.value = props.isDrawerOpen
	}
)

async function submitForm() {
	if (data.value.type === 'onetime') {
		data.value.date_complete = data.value.date_start
	}

	const dataId = data.value?.id ?? null
	const { error, isError } = await apiCreateOrUpdate('tasks', data.value, dataId)
	apiError.value = error.value

	if (!isError.value) {
		emit('update', data.value)
		isVisible.value = false
		resetForm()
	}
}

async function destroy() {
	const dataId = data.value?.id ?? null
	await apiDestroy('tasks', dataId)
	emit('update', data.value)
	isVisible.value = false
}

function cancel() {
	isVisible.value = false
	resetFormErrors()
	nextTick(() => {
		resetForm()
	})
}

function resetForm() {
	refForm.value?.reset()
	data.value = JSON.parse(JSON.stringify(props.data))
}

watch(
	() => isVisible.value,
	() => {
		emit('update:isDrawerOpen', isVisible.value)
	}
)
</script>

<template>
	<VNavigationDrawer
		temporary
		location="end"
		v-model="isVisible"
		width="620"
		class="scrollable-content">
		<AppDrawerHeaderSection
			:title="data.id ? $t('task.update') : $t('task.add')"
			@cancel="isVisible = false" />

		<PerfectScrollbar :options="{ wheelPropagation: false }">
			<VCard flat>
				<VCardText>
					<VForm ref="refForm" @submit.prevent="submitForm()">
						<VRow>
							<VCol cols="12" v-if="data.id">
								{{ $t('task.created_at') }}:
								{{ date(data.created_at) }}
							</VCol>

							<VCol cols="12">
								<AppTextField
									v-model="data.title"
									:label="$t('task.title') + ' *'"
									:error="formErrors.title"
									:error-messages="formErrors.title" />
							</VCol>

							<VCol cols="12">
								<AppDateTimePicker
									v-model="data.date_start"
									:label="$t('task.date_start') + ' *'"
									:placeholder="$t('task.date_start')"
									:error="formErrors.date_start"
									:error-messages="formErrors.date_start" />
							</VCol>

							<VCol cols="12" v-if="data.type != 'onetime'">
								<AppDateTimePicker
									v-model="data.date_complete"
									:label="$t('task.date_complete') + ' *'"
									:placeholder="$t('calendar.select_date')"
									:error="formErrors.date_complete"
									:error-messages="formErrors.date_complete" />
							</VCol>

							<VCol cols="12">
								<AppSelect
									v-model="data.type"
									:label="$t('task.type') + ' *'"
									:items="_settings.task.types"
									:item-title="(item) => item.title"
									:item-value="(item) => item.value"
									:error="formErrors.type"
									:error-messages="formErrors.type" />
							</VCol>

							<VCol cols="12">
								<AppSelect
									v-model="data.status"
									:label="$t('task.status') + ' *'"
									:items="_settings.task.statuses"
									:item-title="(item) => item.title"
									:item-value="(item) => item.value"
									:error="formErrors.status"
									:error-messages="formErrors.status" />
							</VCol>

							<VCol cols="12">
								<AppSelect
									v-model="data.level"
									:label="$t('task.level') + ' *'"
									:items="_settings.task.levels"
									:item-title="(item) => item.title"
									:item-value="(item) => item.value"
									:error="formErrors.level"
									:error-messages="formErrors.level" />
							</VCol>

							<VCol cols="12">
								<AppAutocomplete
									v-model="data.object_id"
									@update:search="searchObject"
									:label="$t('task.object') + ' *'"
									:items="objects"
									:item-title="(item) => item.title"
									:item-value="(item) => item.id"
									:error="formErrors.object_id"
									:error-messages="formErrors.object_id" />
							</VCol>

							<VCol cols="12">
								<AppAutocomplete
									v-model="data.employee_id"
									@update:search="searchEmployee"
									:label="$t('task.employee') + ' *'"
									:items="employees"
									:item-title="(item) => item.name"
									:item-value="(item) => item.id"
									:error="formErrors.employee_id"
									:error-messages="formErrors.employee_id" />
							</VCol>

							<VCol cols="12">
								<AppTextarea
									v-model="data.description"
									:label="$t('task.description')"
									:error="formErrors.description"
									:error-messages="formErrors.description" />
							</VCol>

							<VCol cols="12">
								<AppTextarea
									v-model="data.result"
									:label="$t('task.result')"
									:error="formErrors.result"
									:error-messages="formErrors.result" />
							</VCol>

							<VCol cols="12">
								<Files
									v-model="data.files"
									:items="props.data.extendedProps.files"
									showSaveButton="false"
									:error="formErrors.files" />
							</VCol>

							<VCol cols="12">
								<VBtn type="submit" class="me-3">
									{{ $t('form.save') }}
								</VBtn>

								<VBtn variant="outlined" color="secondary" @click="cancel()">
									{{ $t('form.cancel') }}
								</VBtn>

								<ConfirmDialog
									v-if="data.id"
									button-color="error"
									button-variant="tonal"
									:button-text="$t('task.delete')"
									:text="$t('task.confirm_delete_text')"
									@confirm="destroy()" />
							</VCol>
						</VRow>
					</VForm>
				</VCardText>
			</VCard>
		</PerfectScrollbar>
	</VNavigationDrawer>
</template>
