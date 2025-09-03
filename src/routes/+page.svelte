<script>
	import { enhance } from '$app/forms';
	import { slide } from 'svelte/transition';

	let { data } = $props();
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 max-w-6xl mx-auto">
	{#each data.menu_items as menu_item (menu_item.id)}
		<div transition:slide class="rounded-2xl shadow-lg bg-white hover:shadow-xl transition-all duration-300">
			<a href={`/menu_items/${menu_item.id}`} class="block overflow-hidden rounded-t-lg">
				<img src={menu_item.image} alt="menu_itemImage" class="w-full h-80 object-cover hover:scale-105 transition-transform duration-300" />
			</a>
		</div>
	{/each}
</div>