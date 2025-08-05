<script setup>
import authV1BottomShape from '@images/svg/auth-v1-bottom-shape.svg?raw'
import authV1TopShape from '@images/svg/auth-v1-top-shape.svg?raw'
import { VNodeRenderer } from '@layouts/components/VNodeRenderer'
import { themeConfig } from '@themeConfig'

definePageMeta({
	layout: 'blank',
	sanctum: {
		excluded: true,
	},
})

const fields = [{ key: 'login' }]
const { formWatch, getFormData } = useForm()
const { apiError, formErrors } = formWatch(fields)
const formDisabled = ref(false)
const formData = getFormData(fields)

async function submit() {
	formDisabled.value = true

	const { error, isError, response } = await apiCreateOrUpdate('auth/code', formData.value)

	if (!isError.value) {
		useState('userForgotPasswordData', () => ({
			login: formData.value.login,
			loginType: response.value?.login_type,
		}))

		formData.value.login = null

		await navigateTo('/auth/two-steps')
	}

	formDisabled.value = false
	apiError.value = error.value
}
</script>

<template>
	<div class="auth-wrapper d-flex align-center justify-center pa-4">
		<div class="position-relative my-sm-16">
			<VNodeRenderer
				:nodes="h('div', { innerHTML: authV1TopShape })"
				class="text-primary auth-v1-top-shape d-none d-sm-block" />

			<VNodeRenderer
				:nodes="h('div', { innerHTML: authV1BottomShape })"
				class="text-primary auth-v1-bottom-shape d-none d-sm-block" />

			<VCard class="auth-card pa-4" max-width="448">
				<VCardItem class="justify-center">
					<template #prepend>
						<div class="d-flex">
							<VNodeRenderer :nodes="themeConfig.app.logo" />
						</div>
					</template>

					<VCardTitle class="font-weight-bold text-capitalize text-h3 py-1">
						{{ themeConfig.app.title }}
					</VCardTitle>
				</VCardItem>

				<VCardText class="pt-2">
					<h4 class="text-h4 mb-1">
						{{ $t('forgot_password.title') }}
					</h4>
					<p class="mb-0">
						{{ $t('forgot_password.subtitle') }}
					</p>
				</VCardText>

				<VCardText>
					<VForm @submit.prevent="submit" :disabled="formDisabled">
						<VRow>
							<VCol cols="12">
								<AppTextField
									v-model="formData.login"
									:label="$t('forgot_password.login')"
									:error="formErrors.login"
									:error-messages="formErrors.login" />
							</VCol>

							<VCol cols="12">
								<VBtn block type="submit" :disabled="formDisabled">
									{{ $t('forgot_password.send') }}
								</VBtn>
							</VCol>

							<VCol cols="12">
								<NuxtLink
									class="d-flex align-center justify-center"
									:to="{ name: 'auth-login' }">
									<VIcon icon="tabler-chevron-left" class="flip-in-rtl" />
									<span>
										{{ $t('forgot_password.back_login') }}
									</span>
								</NuxtLink>
							</VCol>
						</VRow>
					</VForm>
				</VCardText>
			</VCard>
		</div>
	</div>
</template>

<style lang="scss">
@use '@core/scss/template/pages/page-auth.scss';
</style>
