<script setup>
const emit = defineEmits(['submit'])
const i18n = useI18n()
const object = inject('object')
const isVisible = ref(false)

const props = defineProps({
	data: {
		type: Object,
		default: {
			id: null,
			title: null,
			questions: [
				{
					text: '',
					value: null,
				},
			],
			notes: null,
			corrections: null,
		},
	},
})
const data = cleanRef(props.data)

const questionValues = settings().question_values.map((item) => ({
	title: i18n.t('checklist.value_' + item),
	value: item,
}))

let buttonText = 'checklist.add_button'
let title = 'checklist.add_title'
let iconButton = false
let icon = null

if (data.value?.id) {
	buttonText = 'checklist.edit_button'
	title = 'checklist.edit_title'
	iconButton = true
	icon = 'tabler-pencil'
}

watch(
	() => isVisible.value,
	() => {
		if (!data.value?.id && isVisible.value) {
			data.value.questions = [
				{
					text: '',
					value: null,
				},
			]
		}
	}
)

const fields = [
	{
		key: 'title',
		hidden: true,
	},
	{
		key: 'questions',
		hidden: true,
	},
	{
		key: 'notes',
		hidden: true,
	},
	{
		key: 'corrections',
		hidden: true,
	},
]
</script>

<template>
	<FormDialog
		endpoint="checklists"
		:hiddenData="{ object_id: object.id, employee_id: user().id }"
		:data="data"
		:fields="fields"
		:buttonText="$t(buttonText)"
		:iconButton="iconButton"
		:icon="icon"
		:title="$t(title)"
		v-model:isVisible="isVisible"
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
			</VRow>

			<VRow>
				<VCol cols="12">
					<FormRow :label="$t('checklist.questions')">
						<div v-if="!data.id">
							<IconBtn
								@click="
									() => {
										dataForm.questions.push({
											text: '',
											value: null,
										})
									}
								">
								<VIcon icon="tabler-plus" />
							</IconBtn>
						</div>

						<div v-for="index in dataForm.questions.length" :key="index">
							<div class="d-flex mb-2">
								<div style="width: 80%">
									<VTextField
										v-model="dataForm.questions[index - 1].text"
										:disabled="data.id"
										:error="formErrors[`questions.${index - 1}.text`]" />
								</div>

								<div style="width: 15%; margin-left: 10px">
									<AppSelect
										:items="questionValues"
										v-model="dataForm.questions[index - 1].value"
										:error="formErrors[`questions.${index - 1}.value`]" />
								</div>

								<div v-if="!data.id">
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

			<VRow>
				<VCol cols="12">
					<AppTextarea v-model="dataForm.notes" :label="$t('checklist.notes')" />
				</VCol>
			</VRow>

			<VRow>
				<VCol cols="12">
					<AppTextarea
						v-model="dataForm.corrections"
						:label="$t('checklist.corrections')" />
				</VCol>
			</VRow>

			<VRow>
				<VCol cols="12">
					<div>{{ $t('checklist.employee') }}: {{ data.employee.name }}</div>

					<div>{{ $t('checklist.date') }}: {{ dateDate(data.date) }}</div>

					<div>{{ $t('checklist.created_at') }}: {{ date(data.created_at) }}</div>

					<div v-if="data.created_at != data.updated_at">
						{{ $t('checklist.updated_at') }}: {{ date(data.updated_at) }}
					</div>

					<div>{{ $t('checklist.organization') }}: {{ object.organization }}</div>
				</VCol>
			</VRow>
		</template>
	</FormDialog>
</template>
