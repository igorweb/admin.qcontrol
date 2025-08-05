<script setup>
const emit = defineEmits(['submit'])
const props = defineProps({
	data: {
		type: Object,
		required: true,
	},
})

const data = ref(props.data)
</script>

<template>
	<VCard v-if="data">
		<VCardItem>
			<VCardTitle class="text-center text-h4">
				{{ data.name }}
			</VCardTitle>
		</VCardItem>

		<VCardText>
			<div class="text-h6 text-center">
				{{ $t('employee.role') }}:
				{{ getSettingsTitle('employee.roles', data.role) }}
			</div>
		</VCardText>

		<VCardText>
			<VList class="card-list">
				<VListItem>
					<span class="text-h6"> {{ $t('employee.branch') }}: </span>

					<span class="text-body-1">
						{{ branch().title }}
					</span>
				</VListItem>

				<VListItem v-for="key in ['phone', 'email', 'login', 'post']" :key="key">
					<span class="text-h6"> {{ $t('employee.' + key) }}: </span>

					<span class="text-body-1">
						{{ data[key] }}
					</span>
				</VListItem>
			</VList>
		</VCardText>

		<VCardText class="d-flex justify-center" v-if="checkRole(['admin', 'pm', 'teamlead'])">
			<div class="d-flex justify-end flex-wrap gap-3">
				<ProfileEdit :data="data" @submit="(e) => emit('submit', e)" />
			</div>
		</VCardText>
	</VCard>
</template>
