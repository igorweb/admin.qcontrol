<script setup>
const props = defineProps({
	items: {
		type: Object,
		required: true,
	},
	value: {
		type: String,
		required: true,
	},
})

const color = ref(null)
const title = ref(null)

watch(
	() => props.value,
	() => {
		const setting = getSettingsItem(props.items, props.value)

		color.value = setting?.color
		title.value = setting?.title
	},
	{ immediate: true }
)
</script>

<template>
	<VChip :color class="font-weight-medium" size="small" v-if="title">
		{{ title }}
	</VChip>
</template>
