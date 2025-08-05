<script setup>
import { setBranch } from '@/utils/auth'
import authV1BottomShape from '@images/svg/auth-v1-bottom-shape.svg?raw'
import authV1TopShape from '@images/svg/auth-v1-top-shape.svg?raw'
import { VNodeRenderer } from '@layouts/components/VNodeRenderer'
import { themeConfig } from '@themeConfig'
import { FetchError } from 'ofetch'

definePageMeta({
	layout: 'blank',
	sanctum: {
		excluded: true,
	},
})

const form = ref({
	login: '',
	password: '',
	remember: false,
})

const errors = ref({
	login: false,
	password: false,
})
const errorMessage = ref(null)

const isPasswordVisible = ref(false)

const { login } = useSanctumAuth()

async function submit() {
	try {
		await login(form.value)

		const userBranch = user().branch
		setBranch(userBranch.id, userBranch.title)

		window.location = '/'
	} catch (e) {
		const apiError = useApiError(e, errors)
		errorMessage.value = apiError?.isValidationError ? null : apiError?.errorMessage
	}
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

				<VCardText class="pt-1">
					<h4 class="text-h4 mb-1">
						{{ $t('login.title') }}
					</h4>
					<p class="mb-0">
						{{ $t('login.subtitle') }}
					</p>
				</VCardText>

				<VCardText>
					<VForm @submit.prevent="submit()">
						{{ errorMessage }}
						<FormMessage :message="errorMessage" />

						<VRow>
							<VCol cols="12">
								<AppTextField
									v-model="form.login"
									autofocus
									:label="$t('login.login')"
									type="text"
									:error="errors.login"
									:error-messages="errors.login"
									:placeholder="$t('login.login_placeholder')" />
							</VCol>

							<VCol cols="12">
								<AppTextField
									v-model="form.password"
									:label="$t('login.password')"
									placeholder="············"
									:type="isPasswordVisible ? 'text' : 'password'"
									:append-inner-icon="
										isPasswordVisible ? 'tabler-eye-off' : 'tabler-eye'
									"
									:error="errors.password"
									:error-messages="errors.password"
									@click:append-inner="isPasswordVisible = !isPasswordVisible" />

								<div
									class="d-flex align-center justify-space-between flex-wrap mt-2 mb-4">
									<NuxtLink
										class="text-primary ms-2 mb-1"
										:to="{ name: 'auth-forgot-password' }">
										{{ $t('login.forgot_password') }}
									</NuxtLink>
								</div>

								<VBtn block type="submit">
									{{ $t('login.submit') }}
								</VBtn>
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
