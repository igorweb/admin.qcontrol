<script setup>
const emit = defineEmits(['submit', 'destroy'])
const props = defineProps({
	title: {
		type: String,
	},
	files: {
		type: Object,
		default: null,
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
				</VListItem>
			</VList>
		</VCardText>
	</VCard>
</template>
