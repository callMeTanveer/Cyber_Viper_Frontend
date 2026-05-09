<template>
	<div class="home">
		<h1>Hello, World!</h1>
		<p class="subtitle">Welcome to Cyber Viper</p>

		<div class="card">
			<h2>Backend Status</h2>

			<div v-if="loading" class="status loading">Checking backend…</div>
			<div v-else-if="error" class="status error">{{ error }}</div>
			<div v-else-if="response" class="status success">
				<p><strong>Message:</strong> {{ response.message }}</p>
				<p><strong>Python:</strong> {{ response.python_version }}</p>
				<p><strong>Platform:</strong> {{ response.platform }}</p>
			</div>

			<button :disabled="loading" @click="fetchHello">
				{{ loading ? "Loading…" : "Call Backend" }}
			</button>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { api } from "@/utils/api";

interface HelloResponse {
	message: string;
	python_version: string;
	platform: string;
}

const loading = ref(false);
const error = ref<string | null>(null);
const response = ref<HelloResponse | null>(null);

async function fetchHello(): Promise<void> {
	loading.value = true;
	error.value = null;
	try {
		response.value = await api.get<HelloResponse>("/common/hello");
	} catch (err) {
		error.value =
			err instanceof Error
				? err.message
				: "Failed to connect to backend. Is it running?";
	} finally {
		loading.value = false;
	}
}

onMounted(fetchHello);
</script>

<style scoped>
.home {
	max-width: 600px;
}

h1 {
	font-size: 2.5rem;
	color: #2c3e50;
	margin-bottom: 0.5rem;
}

.subtitle {
	color: #7f8c8d;
	margin-bottom: 2rem;
	font-size: 1.05rem;
}

.card {
	background: #fff;
	border-radius: 10px;
	padding: 1.75rem;
	box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.card h2 {
	font-size: 1.15rem;
	margin-bottom: 1rem;
	color: #34495e;
}

.status {
	padding: 0.85rem 1rem;
	border-radius: 6px;
	margin-bottom: 1rem;
	font-size: 0.9rem;
	line-height: 1.7;
}

.status.loading {
	background: #eaf4fd;
	color: #1a5c88;
}

.status.success {
	background: #eafaf1;
	color: #1d6e3f;
}

.status.error {
	background: #fdf0f0;
	color: #a93226;
}

button {
	background: #42b983;
	color: #fff;
	border: none;
	padding: 0.6rem 1.4rem;
	border-radius: 6px;
	cursor: pointer;
	font-size: 0.9rem;
	font-weight: 600;
	transition:
		background 0.2s,
		opacity 0.2s;
}

button:hover:not(:disabled) {
	background: #369870;
}

button:disabled {
	opacity: 0.55;
	cursor: not-allowed;
}
</style>
