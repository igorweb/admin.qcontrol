<script setup>
const i18n = useI18n()
const emit = defineEmits(['submit', 'destroy'])
const snackbar = inject('snackbar')
const props = defineProps({
	title: {
		type: String,
	},
	files: {
		type: Object,
		default: null,
	},
	showSaveButton: {
		type: Boolean,
		default: true,
	},
	fileableType: {
		type: String,
		default: null,
	},
	fileableId: {
		type: Number,
		default: null,
	},
})
const filesModel = ref()
const files = ref(props.files)

if (props.fileableType && props.fileableId) {
	loadFiles()
}

async function loadFiles() {
	const { data } = await apiIndex('files', {
		defaultFilters: {
			fileable: props.fileableType + ':' + props.fileableId,
		},
	})
	files.value = toValue(data)
}

const { handleFormResponse } = useForm()

async function save() {
	const data = {
		files: toValue(filesModel),
		fileable_type: props.fileableType,
		fileable_id: props.fileableId,
	}

	const { error, response } = await apiCreateOrUpdate('files', data)

	handleResponse(error, response, 'submit', 'form.data_added')
}

async function destroy(id) {
	const { error, response } = await apiDestroy('files', id)

	handleResponse(error, response, 'destroy', 'form.deleted')
}

const errorMessage = ref(null)

function handleResponse(apiError, response, action, successText) {
	const { errors, isError } = handleFormResponse(apiError, { successText })

	errorMessage.value = errors

	if (!isError) {
		emit(action, response)
		loadFiles()
	}
}
</script>

<template>
	<VCard>
		<VCardItem>
			<VCardTitle>
				{{ props.title ?? $t('form.files') }}
			</VCardTitle>
		</VCardItem>

		<VCardText v-if="files">
			<VList lines="two">
				<VListItem
					v-for="file in files"
					:key="file.id"
					:title="file.title"
					:subtitle="`${file.size}Mb`">
					<template #prepend>
						<VAvatar color="secondary" variant="tonal">
							<VIcon :size="26" :icon="getFileType(file.name)?.icon" />
						</VAvatar>
					</template>

					<template #title>
						<a :href="file.url" target="_blank">{{ file.title }}</a>
					</template>

					<template #append>
						<ConfirmDialog @confirm="(e) => destroy(file.id)" />
					</template>
				</VListItem>
			</VList>
		</VCardText>

		<div v-if="showSaveButton">
			<VCardText>
				<VFileInput
					multiple
					:label="$t('form.file_input')"
					v-model="filesModel"
					:error="errorMessage" />
			</VCardText>

			<VCardText>
				<VBtn @click="save">
					{{ $t('form.save') }}
				</VBtn>
			</VCardText>
		</div>
	</VCard>
</template>
