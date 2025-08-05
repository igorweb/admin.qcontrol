<script setup>
const emit = defineEmits(['update:modelValue'])
const props = defineProps({
	items: {
		type: Object,
		default: null,
	},
	modelValue: {
		type: Object,
		required: true,
	},
	error: {
		type: String,
		default: null,
	},
})

const filesModel = ref()
const files = computed(() => props.items)

emit('update:modelValue', null)

watch(filesModel, () => {
	emit('update:modelValue', filesModel.value)
})
</script>

<template>
	<div>
		<VList lines="two">
			<VListItem
				v-for="(file, index) in files"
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

		<VFileInput
			multiple
			:label="$t('form.file_input')"
			:error="error"
			:error-messages="error"
			v-model="filesModel" />
	</div>
</template>
