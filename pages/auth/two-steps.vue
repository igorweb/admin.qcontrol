<script setup>
import { VOtpInput } from 'vuetify/labs/VOtpInput'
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
const snackbar = ref({})
const fields = [{ key: 'code' }]
const { formWatch, getFormData } = useForm(snackbar)
const { apiError, formErrors } = formWatch(fields)
const formDisabled = ref(false)
const formData = getFormData(fields)

async function submit() {
	formDisabled.value = true

	const { error, isError } = await apiCreateOrUpdate('auth/code-validate', {
		login: user.value?.login,
		code: formData.value.code,
	})

	if (!isError.value) {
		user.value = {
			loginType: user.value.loginType,
			login: user.value.login,
			code: formData.value.code,
		}

		formData.value.code = null

		await navigateTo('/auth/reset-password')
	}
	formDisabled.value = false
	apiError.value = error.value
}
</script>

<template>
	<div>
		<Snackbar v-model="snackbar" />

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

					<div v-if="user?.login && user?.loginType">
						<VCardText class="pt-2">
							<h4 class="text-h4 mb-1">
								{{ $t('two_steps.title') }}
							</h4>
							<p class="mb-2">
								{{ $t(`two_steps.sent_to_${user.loginType}`) }}
								<b>{{ user.login }}</b>
							</p>

							<h6 class="text-base font-weight-medium mt-3">
								{{ $t('two_steps.type_code') }}
							</h6>
						</VCardText>

						<VCardText>
							<VForm @submit.prevent="submit" :disabled="formDisabled">
								<VRow>
									<VCol cols="12">
										<VOtpInput
											v-model="formData.code"
											type="number"
											class="pa-0" />

										<FormMessage type="error" :message="formErrors.code" />
									</VCol>

									<VCol cols="12">
										<VBtn :disabled="formDisabled" block type="submit">
											{{ $t('two_steps.submit') }}
										</VBtn>
									</VCol>

									<VCol cols="12">
										<div class="d-flex justify-center align-center flex-wrap">
											<span class="me-2">
												{{ $t('two_steps.didnot_get_code') }}
											</span>

											<NuxtLink
												class="d-flex align-center justify-center"
												:to="{ path: '/auth/forgot-password' }">
												<span>
													{{ $t('two_steps.resend') }}
												</span>
											</NuxtLink>
										</div>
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
	</div>
</template>

<style lang="scss">
@use '@core/scss/template/pages/page-auth.scss';
</style>
