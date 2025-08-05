import { FetchError } from 'ofetch'

const VALIDATION_ERROR_CODE = 422
const SERVER_ERROR_CODE = 500

export const useApiError = (e, errors = []) => {
	const isFetchError = e instanceof FetchError
	const isValidationError = isFetchError && e.response?.status === VALIDATION_ERROR_CODE
	const code = isFetchError ? e.response?.status : SERVER_ERROR_CODE
	const data = e.response?._data
	const errorMessage = data?.message
	const errorValues = toValue(errors)

	for (const key in errorValues) {
		if (data?.errors && data.errors[key]) {
			errorValues[key] = data.errors[key]
		} else {
			errorValues[key] = null
		}
	}

	return {
		code,
		isValidationError,
		errors: errorValues,
		errorMessage,
		data,
	}
}
