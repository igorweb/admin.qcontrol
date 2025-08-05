export const useForm = (snackbar = null) => {
	if (!snackbar) {
		snackbar = inject('snackbar')
	}

	function formWatch(fields = [], { successText = 'form.data_updated' } = {}) {
		const apiError = ref()
		const formErrors = ref({})
		const hiddenFormErrors = ref(null)
		const isError = ref(false)
		const errors = ref(null)
		const messageText = ref(null)

		watch(
			() => apiError,
			() => {
				const handler = handleFormResponse(apiError, { successText })
				if (handler.errors) {
					formErrors.value = handler.errors
				}

				fields.forEach((field) => {
					if (!handler.errors || !handler.errors[field.key]) {
						formErrors.value[field.key] = null
					}
				})

				errors.value = handler.errors
				isError.value = handler.isError
				messageText.value = handler.text
			},
			{ deep: true }
		)

		return {
			resetFormErrors: () => resetFormErrors(fields, formErrors),
			apiError,
			formErrors,
			isError,
			messageText,
			hiddenFormErrors,
		}
	}

	function resetFormErrors(fields, formErrors) {
		fields.forEach((field) => {
			formErrors.value[field.key] = null
		})
	}

	function handleFormResponse(apiError, { successText = null } = {}) {
		const errorValue = toValue(apiError)
		let errors = null
		let isError = false
		let text = null

		if (errorValue?.statusCode) {
			isError = true
			errors = errorValue?.errors

			if (errorValue.statusCode == 422) {
				text = 'form.error'
			} else if (errorValue.statusCode == 403) {
				text = 'errors.403'
			} else {
				text = errorValue.statusMessage
			}
		} else {
			text = successText
		}

		if (snackbar) {
			const type = isError ? 'error' : 'success'
			snackbar.value = snackbarSet({ type, text: toValue(text) })
		}

		return {
			errors,
			isError,
			text,
		}
	}

	async function destroyItem(endpoint, id, { successText = null, redirect = null } = {}) {
		const { isError, error, data } = await apiDestroy(endpoint, id)

		handleFormResponse(error, { successText })

		if (isError.value) {
			return false
		}

		if (redirect) {
			await navigateTo('/' + redirect)
		}

		return toValue(data)
	}

	function getFormData(fields) {
		const formData = {}

		fields.forEach((field) => {
			formData[field.key] = null
		})

		return ref(formData)
	}

	return {
		resetFormErrors,
		handleFormResponse,
		destroyItem,
		formWatch,
		getFormData,
	}
}
