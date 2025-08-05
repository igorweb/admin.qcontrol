<script setup>
const i18n = useI18n()

const props = defineProps(['value', 'total'])
const emit = defineEmits(['update:value'])

const value = ref(props.value)

watch(value, (newValue) => {
	emit('update:value', newValue)
})

watch(
	() => props.total,
	(newValue) => {
		setItems()
	}
)

const variants = [10, 25, 50, 100]

const items = ref([])

const setItems = () => {
	let result = []

	variants.forEach((variant, index) => {
		if (props.total >= variant || props.total > variants[index - 1]) {
			result.push({ value: variant, title: variant })
		}
	})

	if (props.total > variants[result.length - 1]) {
		result.push({ value: -1, title: i18n.t('pagination.all') })
	}

	items.value = result
}

setItems()
</script>

<template>
	<AppSelect
		v-if="items.length > 1"
		:model-value="value"
		:items="items"
		style="inline-size: 6rem"
		@update:model-value="value = parseInt($event, 10)" />
</template>
