<script setup>
const emit = defineEmits(['update:modelValue', 'update:title', 'delete'])
const props = defineProps({
	items: {
		type: Array,
		default: [],
	},
	modelValue: {
		type: Array,
		required: true,
	},
	errors: {
		type: Array,
		default: null,
	},
})

const defaultFiles =
	props.items?.length > 0 ? [...props.items] : [{ url: null, title: null, file: null }]
const files = ref(defaultFiles)

watch(
	files,
	() => {
		const modelValue = []

		files.value.forEach((item) => {
			modelValue.push({
				id: item.id,
				title: item.title,
				file: Array.isArray(item.file) ? item.file[0] : item.file,
			})
		})

		emit('update:modelValue', modelValue)
	},
	{ deep: true }
)

const errors = computed(() => {
	if (!props.errors || typeof props.errors !== 'object') return []

	const result = []

	for (const key in props.error) {
		const match = key.match(/^files_data\.(\d+)\.(title|file)$/)
		if (match) {
			const idx = Number(match[1])
			const field = match[2]
			if (!result[idx]) result[idx] = {}
			result[idx][field] = Array.isArray(props.error[key])
				? props.error[key][0]
				: props.error[key]
		}
	}
	return result
})

function addItem() {
	files.value.push({ url: null, title: null, file: null })
	errors.value.push({ title: null, file: null })
}

const deleteIds = ref([])

function deleteItem(index) {
	const fileId = files.value[index]?.id

	if (fileId) {
		deleteIds.value.push(fileId)
	}

	emit('delete', deleteIds.value)

	files.value.splice(index, 1)
}
</script>

<template>
	<div>
		<VCardTitle>{{ $t('files.files') }}</VCardTitle>

		<IconBtn class="mb-1" @click="addItem()">
			<VIcon icon="tabler-plus" />
		</IconBtn>

		<VRow v-for="(file, index) in files" :key="index" class="row mb-2">
			<VCol cols="12" md="9">
				<div class="mb-4">
					<AppTextField
						v-model="file.title"
						:label="$t('files.title')"
						:error="errors[index]?.title"
						:error-messages="errors[index]?.title" />
				</div>

				<VFileInput
					v-model="file.file"
					:label="$t('files.input')"
					:multiple="false"
					:error="errors[index]?.file"
					:error-messages="errors[index]?.file" />
			</VCol>

			<VCol cols="12" md="2">
				<div v-if="file.url && file.name">
					<a :href="file.url" target="_blank" class="mr-2 mt-5 d-block text-center">
						<img
							:src="file.url"
							style="max-width: 100%; max-height: 70px"
							v-if="getFileType(file?.name)?.type === 'image'" />

						<VAvatar color="secondary" variant="tonal" v-else>
							<VIcon :size="26" :icon="getFileType(file?.name)?.icon" />
						</VAvatar>
					</a>

					<div v-if="file.size" class="text-center">{{ file.size }}Mb</div>
				</div>
			</VCol>

			<VCol cols="12" md="1">
				<IconBtn class="mt-5" @click="deleteItem(index)">
					<VIcon icon="tabler-trash" color="error" size="20" />
				</IconBtn>
			</VCol>
		</VRow>
	</div>
</template>
