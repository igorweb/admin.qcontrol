<script setup>
const emit = defineEmits(['submit'])
const object = inject('object')
const isVisible = ref(false)
const props = defineProps({
	formDisabled: {
		type: Boolean,
		default: false,
	},
	data: {
		type: Object,
		default: {
			id: null,
			title: null,
			repeat: null,
			repeat_day: null,
			date: null,
			employees: [],
			questions: [
				{
					text: '',
				},
			],
		},
	},
})
const data = cleanRef(props.data)

let buttonText = 'checklist.add_template_button'
let title = 'checklist.add_template_title'
let iconButton = false
let icon = null

if (data.value?.id) {
	buttonText = 'checklist.edit_template_button'
	title = 'checklist.edit_template_title'
	iconButton = true
	icon = 'tabler-pencil'
}

watch(
	() => isVisible.value,
	() => {
		if (!data.value?.id && isVisible.value) {
			data.value.questions = [{ text: '' }]
		}
	}
)

const fields = [
	{ key: 'title', hidden: true },
	{ key: 'employees', hidden: true },
	{ key: 'repeat', hidden: true },
	{ key: 'repeat_day', hidden: true },
	{ key: 'date', hidden: true },
	{ key: 'questions', hidden: true },
]

const employeesSearch = async (name) => {
	if (name.length <= 2) return []

	const { data } = await apiIndex('employees', {
		defaultFilters: {
			name,
			role: 'supervision',
		},
	})

	return data.value.map((item) => ({
		value: item.id,
		title: item.name,
	}))
}
const employees = props.data.employees.map((item) => ({
	value: item.id,
	title: item.name,
}))

data.value.employees = props.data.employees.map((item) => item.id)
</script>

<template>
	<FormDialog
		v-if="data"
		endpoint="checklist-templates"
		:hiddenData="{ object_id: object.id, employee_id: user().id }"
		:data="data"
		:fields="fields"
		:buttonText="$t(buttonText)"
		:iconButton="iconButton"
		:icon="icon"
		:title="$t(title)"
		v-model:isVisible="isVisible"
		:formDisabled="formDisabled"
		@submit="(e) => emit('submit', e)">
		<template #="{ formErrors, dataForm }">
			<VRow>
				<VCol cols="12">
					<AppTextField
						v-model="dataForm.title"
						:label="$t('checklist.title') + '*'"
						:error="formErrors.title"
						:error-messages="formErrors.title" />
				</VCol>

				<VCol cols="12">
					<Autocomplete
						:label="$t('checklist.employees')"
						:search="employeesSearch"
						:multiple="true"
						v-model:items="employees"
						v-model="dataForm.employees"
						:error="formErrors.employees"
						:error-messages="formErrors.employees" />
				</VCol>

				<VCol cols="12">
					<AppSelect
						v-model="dataForm.repeat"
						:error="formErrors.repeat"
						:error-messages="formErrors.repeat"
						:label="$t('checklist.repeat') + ' *'"
						:items="
							settings().repeats.map((repeat) => ({
								title: $t('repeats.' + repeat),
								value: repeat,
							}))
						" />
				</VCol>

				<VCol cols="12" v-if="dataForm.repeat == 'everyweek'">
					<AppSelect
						v-model="dataForm.repeat_day"
						:error="formErrors.repeat_day"
						:error-messages="formErrors.repeat_day"
						:label="$t('checklist.repeat_day') + ' *'"
						:items="
							settings().day_of_week.map((day) => ({
								title: $t('day_of_week.' + day),
								value: day,
							}))
						" />
				</VCol>

				<VCol cols="12">
					<AppDateTimePicker
						v-model="dataForm.date"
						:label="$t('checklist.date') + ' *'"
						:error="formErrors.date"
						:error-messages="formErrors.date" />
				</VCol>

				<VCol cols="12" v-if="dataForm.repeat == 'everymonth'">
					<AppSelect
						v-model="dataForm.repeat_day"
						:error="formErrors.repeat_day"
						:error-messages="formErrors.repeat_day"
						:label="$t('checklist.repeat_day') + ' *'"
						:items="days()" />
				</VCol>

				<VCol cols="12">
					<FormRow :label="$t('checklist.questions')">
						<div>
							<IconBtn
								@click="
									() => {
										dataForm.questions.push({ text: '' })
									}
								">
								<VIcon icon="tabler-plus" />
							</IconBtn>
						</div>

						<div v-for="index in dataForm.questions.length" :key="index">
							<div class="d-flex mb-2">
								<div style="width: 95%">
									<VTextField
										v-model="dataForm.questions[index - 1].text"
										:error="formErrors[`questions.${index - 1}.text`]" />
								</div>

								<div>
									<IconBtn
										@click="
											() => {
												if (dataForm.questions.length > 1) {
													dataForm.questions.splice(index - 1, 1)
												}
											}
										">
										<VIcon icon="tabler-minus" />
									</IconBtn>
								</div>
							</div>
						</div>
					</FormRow>
				</VCol>
			</VRow>
		</template>
	</FormDialog>
</template>
