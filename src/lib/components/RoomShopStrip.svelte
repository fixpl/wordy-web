<script lang="ts">
	import { SHOP_COPY, SHOP_HIGHLIGHTS, type ShopCategory } from '$lib/content/siteContent';

	let activeCategory = $state<ShopCategory>('food');

	const visibleItems = $derived(
		SHOP_HIGHLIGHTS.filter((item) => item.category === activeCategory)
	);
</script>

<div class="shop-strip">
	<div class="shop-head">
		<div class="shop-copy">
			<h3>{SHOP_COPY.title}</h3>
			<p>{SHOP_COPY.intro}</p>
		</div>

		<div class="shop-tabs" role="tablist" aria-label="모아모아 상점 품목 선택">
			<button
				type="button"
				role="tab"
				aria-selected={activeCategory === 'food'}
				class={['shop-tab', activeCategory === 'food' && 'active']}
				onclick={() => (activeCategory = 'food')}
			>
				간식 · 장난감
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeCategory === 'room'}
				class={['shop-tab', activeCategory === 'room' && 'active']}
				onclick={() => (activeCategory = 'room')}
			>
				3D 방 가구
			</button>
		</div>
	</div>

	<div role="tabpanel">
		<ul class="shop-grid">
			{#each visibleItems as item (item.id)}
				<li class="shop-item">
					<div class="item-icon">
						<img src={item.image} alt={item.name} width="84" height="84" loading="lazy" />
					</div>
					<div class="item-text">
						<strong>{item.name}</strong>
						<span>{item.detail}</span>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</div>

<style>
	.shop-strip {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		padding-top: clamp(1.75rem, 3.5vw, 2.5rem);
		border-top: 1px solid rgba(11, 122, 139, 0.16);
	}

	.shop-head {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.shop-copy {
		max-width: 56ch;
	}

	.shop-copy h3 {
		font-family: var(--font-display);
		font-size: var(--text-body);
		color: var(--aqua-ink);
		margin-bottom: 0.3rem;
	}

	.shop-copy p {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	.shop-tabs {
		display: inline-grid;
		grid-template-columns: repeat(2, minmax(112px, auto));
		gap: 4px;
		padding: 4px;
		border-radius: var(--radius-pill);
		background-color: var(--surface);
		border: 1px solid var(--line);
	}

	.shop-tab {
		min-height: 44px;
		padding: 0 1rem;
		border: 0;
		border-radius: var(--radius-pill);
		background-color: transparent;
		color: var(--ink-muted);
		font-weight: 700;
		font-size: var(--text-sm);
		transition:
			background-color 160ms var(--ease-out),
			color 160ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	.shop-tab:active {
		transform: scale(0.97);
	}

	.shop-tab.active {
		background-color: var(--aqua);
		color: #ffffff;
	}

	.shop-grid {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	.shop-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.65rem;
		padding: 1.15rem 0.9rem;
		border-radius: var(--radius-lg);
		background-color: var(--surface);
		border: 1px solid var(--line);
	}

	.item-icon {
		width: 84px;
		height: 84px;
		display: grid;
		place-items: center;
	}

	.item-icon img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		filter: drop-shadow(0 8px 12px rgba(60, 42, 30, 0.1));
		transition: transform 200ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.shop-item:hover .item-icon img {
			transform: translateY(-3px) scale(1.04);
		}
	}

	.item-text {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.item-text strong {
		font-size: var(--text-body);
		color: var(--ink);
	}

	.item-text span {
		font-size: var(--text-sm);
		color: var(--ink-muted);
	}

	@media (max-width: 820px) {
		.shop-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
