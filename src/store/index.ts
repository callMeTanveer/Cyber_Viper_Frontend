import { defineStore } from "pinia";
import { ref } from "vue";

/**
 * Root application store.
 *
 * Add gloabal state (e.g. user info, notifications, theme etc.)
 *
 */

export const userAppStore = defineStore("app", () => {
	const appName = ref("Cyber Viper");
	const isLoading = ref(false);

	function setLoading(loading: boolean) {
		isLoading.value = loading;
	}

	return {
		appName,
		isLoading,
		setLoading,
	};
});
