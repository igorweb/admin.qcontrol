<script setup>
const refresh = ref(1)

function templateSubmit(e) {
	refresh.value = rand()
}
</script>

<template>
	<VRow>
		<VCol cols="12">
			<ObjectChecklistCollection :refresh />
		</VCol>

		<VCol cols="12">
			<ObjectChecklistTemplates @submit="templateSubmit" />
		</VCol>
	</VRow>
</template>
