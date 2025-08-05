<script setup>
const emit = defineEmits(['submit'])
const object = inject('object')
const { destroyItem } = useForm()
</script>

<template>
	<VCard v-if="object">
		<VCardItem>
			<div class="text-center text-h4">
				<Back to="/objects" />
				{{ object.title }}
			</div>
		</VCardItem>

		<VCardText>
			<div class="text-h6 text-center">
				{{ $t('object.status') }}:
				{{ getSettingsItem(settings().object.statuses, object.status).title }}
			</div>
		</VCardText>

		<VCardText>
			<div class="d-flex justify-center gap-5">
				<div class="text-h6 text-center">
					<div>{{ $t('object.date_start') }}:</div>
					{{ object.date_start }}
				</div>

				<div class="text-h6 text-center">
					<div>{{ $t('object.priority') }}:</div>
					{{ getSettingsItem(settings().object.priorities, object.priority).title }}
				</div>
			</div>
		</VCardText>

		<VCardText>
			<div class="text-h6 mb-2">{{ $t('project.progress') }}: {{ object.progress }}%</div>

			<VProgressLinear
				:model-value="object.progress"
				:color="getProgressColor(object.progress)"
				rounded />
		</VCardText>

		<VCardText>
			<VList class="card-list">
				<VListItem>
					<span class="text-h6"> {{ $t('object.organization') }}: </span>

					<span class="text-body-1">
						{{ object.organization }}
					</span>
				</VListItem>

				<VListItem>
					<span class="text-h6"> {{ $t('object.implementer') }}: </span>

					<span class="text-body-1">
						{{ object.implementer.name }}
					</span>
				</VListItem>

				<VListItem>
					<span class="text-h6"> {{ $t('object.address') }}: </span>

					<span class="text-body-1">
						{{ object.address }}
					</span>
				</VListItem>
			</VList>
		</VCardText>

		<VCardText class="d-flex justify-center">
			<div class="d-flex justify-end flex-wrap gap-3">
				<ObjectAdd :data="object" @submit="(e) => emit('submit', e)" />

				<ConfirmDialog
					button-color="error"
					button-variant="tonal"
					:button-text="$t('object.delete')"
					:text="$t('object.confirm_delete_text')"
					@confirm="destroyItem('objects', object.id, { redirect: 'objects' })" />
			</div>
		</VCardText>
	</VCard>
</template>
