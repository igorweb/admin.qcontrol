<script setup>
const { data: objects } = await apiIndex('objects', {
	defaultLimit: 100,
})

const markers = objects.value.map((obj) => ({
	coords: obj.coords,
	popup: obj.title,
}))

const mapCenter = objects[0]?.coords ?? null
</script>

<template>
	<VCard>
		<VCardItem>
			<VCardTitle>
				{{ $t('project.projects_map') }}
			</VCardTitle>
		</VCardItem>

		<VCardText>
			<Map :markers="markers" :mapCenter mapZoom="10" />
		</VCardText>
	</VCard>
</template>
