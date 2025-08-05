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

const user = useState('userForgotPasswordData')
const isPasswordVisible = ref(false)
const isConfirmPasswordVisible = ref(false)
const fields = [{ key: 'password' }, { key: 'password_confirmation' }]
const { formWatch, getFormData } = useForm()
const { apiError, formErrors } = formWatch(fields)
const formDisabled = ref(false)
const formData = getFormData(fields)

async function submit() {
	formDisabled.value = true

	const { error, isError } = await apiCreateOrUpdate('auth/reset-password', {
		login: user.value?.login,
		code: user.value?.code,
		password: formData.value.password,
		password_confirmation: formData.value.password_confirmation,
	})

	if (!isError.value) {
		user.value = null
		formData.value.password = null
		formData.value.password_confirmation = null

		await navigateTo('/auth/login')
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

				<div v-if="user?.login && user?.code">
					<VCardText class="pt-2">
						<h4 class="text-h4 mb-1">
							{{ $t('two_steps.title') }}
						</h4>
						<p class="mb-2">
							{{ $t(`two_steps.sent_to_${user.loginType}`) }}
							<b>{{ user.login }}</b>
						</p>
					</VCardText>

					<VCardText>
						<VForm @submit.prevent="submit" :disabled="formDisabled">
							<VRow>
								<VCol cols="12">
									<AppTextField
										v-model="formData.password"
										autofocus
										:label="$t('reset_password.new_password')"
										placeholder="············"
										:type="isPasswordVisible ? 'text' : 'password'"
										:append-inner-icon="
											isPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'
										"
										@click:append-inner="isPasswordVisible = !isPasswordVisible"
										:error="formErrors.password"
										:error-messages="formErrors.password" />
								</VCol>

								<VCol cols="12">
									<AppTextField
										v-model="formData.password_confirmation"
										:label="$t('reset_password.confirm_password')"
										placeholder="············"
										:type="isConfirmPasswordVisible ? 'text' : 'password'"
										:append-inner-icon="
											isConfirmPasswordVisible
												? 'tabler-eye-off'
												: 'tabler-eye'
										"
										@click:append-inner="
											isConfirmPasswordVisible = !isConfirmPasswordVisible
										"
										:error="formErrors.password_confirmation"
										:error-messages="formErrors.password_confirmation" />
								</VCol>

								<VCol cols="12">
									<VBtn block type="submit">
										{{ $t('reset_password.update_password') }}
									</VBtn>
								</VCol>

								<VCol cols="12">
									<NuxtLink
										class="d-flex align-center justify-center"
										:to="{ name: 'auth-login' }">
										<VIcon icon="tabler-chevron-left" class="flip-in-rtl" />
										<span>{{ $t('reset_password.back_login') }}</span>
									</NuxtLink>
								</VCol>
							</VRow>
						</VForm>
					</VCardText>
				</div>

				<div v-else>
					<VCardText>
						<VRow>
							<VCol cols="12">
								<FormMessage
									type="error"
									:message="$t('two_steps.login_save_error')"
									class="mb-3 text-center text-h5" />

								<div class="d-flex justify-center align-center flex-wrap">
									<VBtn block :to="{ path: '/auth/forgot-password' }">
										{{ $t('two_steps.resend') }}
									</VBtn>
								</div>
							</VCol>
						</VRow>
					</VCardText>
				</div>
			</VCard>
		</div>
	</div>
</template>

<style lang="scss">
@use '@core/scss/template/pages/page-auth.scss';
</style>
