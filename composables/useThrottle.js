export function useThrottle(delay = 500) {
	const throttleRunTime = ref(null)

	const checkThrottle = () => {
		const current = new Date().getTime()

		if (!throttleRunTime.value) {
			throttleRunTime.value = current
			return false
		}

		const diff = current - throttleRunTime.value

		if (diff > delay) {
			throttleRunTime.value = current
			return false
		} else {
			return true
		}
	}

	return {
		checkThrottle,
	}
}
