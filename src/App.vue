<template>
	<div id="app">
		<nav class="navbar">
			<span class="brand">Cyber Viper</span>
			<div class="nav-links">
				<RouterLink to="/">Home</RouterLink>
			</div>
		</nav>

		<main class="main-content">
			<RouterView />
		</main>
	</div>
</template>

<script setup lang="ts">
import { RouterLink, RouterView } from "vue-router";
</script>

<style>
*,
*::before,
*::after {
	box-sizing: border-box;
	margin: 0;
	padding: 0;
}

body {
	font-family:
		-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu,
		Cantarell, sans-serif;
	background-color: #f5f7fa;
	color: #2c3e50;
	line-height: 1.6;
}

#app {
	min-height: 100vh;
	display: flex;
	flex-direction: column;
}
</style>

<style scoped>
.navbar {
	background-color: #2c3e50;
	padding: 0 2rem;
	height: 60px;
	display: flex;
	align-items: center;
	justify-content: space-between;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.brand {
	color: #fff;
	font-size: 1.25rem;
	font-weight: 700;
	letter-spacing: 0.5px;
}

.nav-links {
	display: flex;
	gap: 1.5rem;
}

.nav-links a {
	color: #bdc3c7;
	text-decoration: none;
	font-weight: 500;
	font-size: 0.95rem;
	transition: color 0.2s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
	color: #42b983;
}

.main-content {
	flex: 1;
	padding: 2rem;
	max-width: 1200px;
	width: 100%;
	margin: 0 auto;
}
</style>
