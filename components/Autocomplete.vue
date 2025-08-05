<script setup>
const props = defineProps({
	modelValue: {
		type: Object,
		required: true,
	},
	items: {
		type: Array,
		required: true,
	},
	label: {
		type: String,
		required: true,
	},
	multiple: {
		type: Boolean,
		default: false,
	},
	search: {
		type: Function,
	},
})
const emit = defineEmits(['update:modelValue', 'update:items'])
const items = ref(props.items)
const data = ref(props.modelValue)

watch(data, () => {
	emit('update:modelValue', data.value)
})

watch(items, () => {
	emit('update:items', items.value)
})

const search = async (searchString) => {
	const result = await props.search(searchString)

	if (result.length == 0) return

	if (!items.value) {
		items.value = []
	}

	result.forEach((resultItem) => {
		const itemExists = items.value.filter((existsItem) => resultItem.value == existsItem.value)

		if (itemExists.length == 0) {
			items.value.push(resultItem)
		}
	})
}

const modelUpdate = (data) => {
	if (dataValueIsNull(data)) {
		items.value = []
	}
}

const focused = (e) => {
	if (dataValueIsNull(data.value)) {
		items.value = []
	}

	if (props.multiple) {
		items.value = items.value.filter((item) => data.value.includes(item.value))
	} else {
		items.value = items.value.filter((item) => item.value == data.value)
	}
}

const dataValueIsNull = (data) => {
	if (!data || (props.multiple && data.length == 0)) {
		return true
	}

	return false
}
</script>

<template>
	<AppAutocomplete
		:chips="multiple"
		:clearable="multiple"
		:closable-chips="multiple"
		hide-selected
		persistent-clear
		v-model="data"
		:multiple="multiple"
		:label="label"
		@update:modelValue="(e) => modelUpdate(e)"
		@update:search="(e) => search(e)"
		@update:focused="(e) => focused(e)"
		:items="items">
		<template #chip="{ props, item }" v-if="multiple">
			<VChip v-bind="props" :text="item.raw.title" />
		</template>

		<template #item="{ props, item }">
			<VListItem v-bind="props" :title="item.raw.title" />
		</template>
	</AppAutocomplete>
</template>
