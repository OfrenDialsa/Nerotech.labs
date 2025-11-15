<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Mail, Phone, ChevronDown, ArrowRight } from '@lucide/svelte';

	let { children } = $props();

	let isOpen = $state(false);

	let isServicesOpen = $state(false);
	let closeTimeout: NodeJS.Timeout | null = null;

	function openServices() {
		if (closeTimeout) clearTimeout(closeTimeout);
		isServicesOpen = true;
	}

	function closeServicesWithDelay() {
		closeTimeout = setTimeout(() => {
			isServicesOpen = false;
		}, 100);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div
	class="relative min-h-screen
    overflow-hidden before:absolute
    before:inset-0
    before:bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]
    before:bg-size-[26px_26px]
    before:opacity-40"
>
	<nav
		class="sticky top-0 z-50 border-gray-200 bg-linear-to-b from-green-100 to-transparent px-4 py-3 md:px-8"
	>
		<div class="mx-auto flex max-w-7xl items-center justify-between">
			<a href="/" class="flex items-center gap-2">
				<img
					src="https://raw.githubusercontent.com/OfrenDialsa/Mediacontent/refs/heads/main/nerotech/Icon.png"
					alt="Logo"
					class="h-8 w-8 object-contain"
				/>

				<span
					class="bg-linear-to-r from-black to-green-500 bg-clip-text text-xl font-semibold text-transparent"
				>
					Nerotech Labs
				</span>
			</a>

			<ul class="hidden items-center gap-6 font-medium text-gray-700 md:flex">
				<li><a href="/" class="hover:text-green-600">Home</a></li>

				<li class="group relative">
					<button
						class="flex items-center gap-1 hover:text-green-600"
						onmouseenter={openServices}
						onmouseleave={closeServicesWithDelay}
					>
						Services
						<ChevronDown size={16} />
					</button>

					{#if isServicesOpen}
						<ul
							class="absolute left-0 mt-2 w-60 rounded-lg bg-white shadow-md"
							onmouseenter={openServices}
							onmouseleave={closeServicesWithDelay}
						>
							<li>
								<a
									href="/services/webdev"
									class="flex items-center justify-between px-6 py-3 hover:bg-gray-100"
								>
									Web Development
									<span><ArrowRight /></span>
								</a>
							</li>

							<li>
								<a
									href="/services/mobile"
									class="flex items-center justify-between px-6 py-3 hover:bg-gray-100"
								>
									Mobile Apps
									<span class="text-green-600"><ArrowRight /></span>
								</a>
							</li>

							<li>
								<a
									href="/services/design"
									class="flex items-center justify-between px-6 py-3 hover:bg-gray-100"
								>
									UI/UX Design
									<span class="text-green-600"><ArrowRight /></span>
								</a>
							</li>
						</ul>
					{/if}
				</li>

				<li><a href="/portfolio" class="hover:text-green-600">Portfolio</a></li>
				<li><a href="/blog" class="hover:text-green-600">Blog</a></li>
				<li><a href="/contact" class="hover:text-green-600">Contact Us</a></li>
			</ul>

			<ul class="hidden items-center gap-4 md:flex">
				<li>
					<a
						href="mailto:youremail@example.com"
						aria-label="Email"
						class="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:text-green-600"
					>
						<Mail size={18} />
					</a>
				</li>
				<li>
					<a
						href="https://wa.me/628xxxxxxxxx"
						aria-label="WhatsApp"
						target="_blank"
						class="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:text-green-600"
					>
						<Phone size={18} />
					</a>
				</li>
			</ul>

			<!-- Mobile Toggle -->
			<button class="rounded p-2 hover:bg-gray-100 md:hidden" onclick={() => (isOpen = !isOpen)}>
				{#if isOpen}
					<span class="text-2xl">✕</span>
				{:else}
					<span class="text-2xl">☰</span>
				{/if}
			</button>
		</div>

		{#if isOpen}
			<ul
				class="mt-2 flex flex-col gap-3 border-t border-gray-200 pt-3 pb-3 text-gray-700 md:hidden"
			>
				<li><a href="/" class="block px-4 py-2 hover:bg-gray-100">Home</a></li>

				<li>
					<button
						class="flex w-full items-center justify-between px-4 py-2 hover:bg-gray-100"
						onclick={() => (isServicesOpen = !isServicesOpen)}
					>
						Services
						<ChevronDown
							size={16}
							class={isServicesOpen ? 'rotate-180 transition' : 'transition'}
						/>
					</button>

					{#if isServicesOpen}
						<ul class="mt-1 ml-4 flex flex-col gap-1 border-l pl-4">
							<li>
								<a href="/services/webdev" class="block py-1 hover:text-green-600"
									>Web Development</a
								>
							</li>
							<li>
								<a href="/services/mobile" class="block py-1 hover:text-green-600">Mobile Apps</a>
							</li>
							<li>
								<a href="/services/design" class="block py-1 hover:text-green-600">UI/UX Design</a>
							</li>
						</ul>
					{/if}
				</li>

				<li><a href="/portfolio" class="block px-4 py-2 hover:bg-gray-100">Portfolio</a></li>
				<li><a href="/blog" class="block px-4 py-2 hover:bg-gray-100">Blog</a></li>
				<li><a href="/contact" class="block px-4 py-2 hover:bg-gray-100">Contact</a></li>
			</ul>
		{/if}
	</nav>

	{@render children()}
</div>
