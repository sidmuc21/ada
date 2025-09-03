<script>
	import '../app.css';

	let { children } = $props();
</script>

<h1 class="text-7xl text-center my-6 text-[#5bbfe0] ">ADA RESTAURANT</h1>

<nav class="flex justify-evenly p-4 text-[#5bbfe0] shadow-md">
	<a href="/" class="border-1 border-solid p-3 rounded-xl">HOME</a>
	<a href="/admin" class="border-1 border-solid p-3 rounded-xl">ADMIN</a>
	<a href="/login" class="border-1 border-solid p-3 rounded-xl">LOG IN</a>
</nav>


{@render children()}
