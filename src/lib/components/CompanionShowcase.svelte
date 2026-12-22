<script lang="ts">
	import { COMPANIONS } from '$lib/content/siteContent';

	let selectedCompanionId = $state<'moru' | 'poyo'>('moru');
	const companion = $derived(
		COMPANIONS.find((c) => c.id === selectedCompanionId) ?? COMPANIONS[0]
	);
</script>

<div class="companion-showcase">
	<div class="companion-header">
		<div class="companion-copy">
			<h3>{companion.name} ({companion.species})</h3>
			<p>{companion.intro}</p>
		</div>

		<div class="switcher" role="tablist" aria-label="친구 선택">
			{#each COMPANIONS as item (item.id)}
				<button
					type="button"
					role="tab"
					aria-selected={item.id === selectedCompanionId}
					class={['switch-btn', item.id === selectedCompanionId && 'active']}
					onclick={() => (selectedCompanionId = item.id)}
				>
					{item.name}
				</button>
			{/each}
		</div>
	</div>

	<ol class="growth-rail">
		{#each companion.stages as stage (stage.stage)}
			<li class="growth-step">
				<div class="sprite-stage">
					<img
						src={stage.image}
						alt={`${companion.name} ${stage.stage}단계 ${stage.title}`}
						width="220"
						height="220"
						loading="lazy"
					/>
				</div>
				<div class="step-meta">
					<p class="step-label">{stage.stage}단계</p>
					<h4 class="step-title">{stage.title}</h4>
					<p class="step-note">{stage.note}</p>
				</div>
			</li>
		{/each}
	</ol>
</div>

<style>
	.companion-showcase {
		display: flex;
		flex-direction: column;
		gap: 1.75rem;
	}

	.companion-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
	}

	.companion-copy {
		max-width: 52ch;
	}

	.companion-copy h3 {
		font-family: var(--font-display);
		font-size: var(--text-body);
		color: var(--aqua-ink);
		margin-bottom: 0.25rem;
	}

	.companion-copy p {
		color: var(--ink-muted);
		font-size: var(--text-body);
	}

	.switcher {
		display: inline-grid;
		grid-template-columns: repeat(2, minmax(92px, 1fr));
		gap: 4px;
		padding: 4px;
		border-radius: var(--radius-pill);
		background-color: var(--surface);
		border: 1px solid var(--line);
	}

	.switch-btn {
		min-height: 44px;
		padding: 0 1rem;
		border: 0;
		border-radius: var(--radius-pill);
		background-color: transparent;
		color: var(--ink-muted);
		font-weight: 700;
		font-size: var(--text-body);
		transition:
			background-color 150ms var(--ease-out),
			color 150ms var(--ease-out),
			transform 140ms var(--ease-out);
	}

	.switch-btn:active {
		transform: scale(0.97);
	}

	.switch-btn.active {
		background-color: var(--aqua);
		color: #ffffff;
	}

	.growth-rail {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: clamp(1rem, 3vw, 2rem);
	}

	.growth-step {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 0.75rem;
		padding: 1.25rem 1rem 1.5rem;
		border-radius: var(--radius-xl);
		background-color: var(--surface);
		border: 1px solid var(--line);
	}

	.sprite-stage {
		width: 100%;
		aspect-ratio: 1 / 1;
		max-width: 196px;
		display: grid;
		place-items: center;
	}

	.sprite-stage img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		filter: drop-shadow(0 12px 18px rgba(60, 42, 30, 0.1));
		transition: transform 200ms var(--ease-out);
	}

	@media (hover: hover) and (pointer: fine) {
		.growth-step:hover .sprite-stage img {
			transform: translateY(-4px) scale(1.03);
		}
	}

	.step-meta {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.step-label {
		font-size: var(--text-sm);
		font-weight: 700;
		color: var(--aqua);
	}

	.step-title {
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-body);
		color: var(--ink);
	}

	.step-note {
		font-size: var(--text-body);
		color: var(--ink-muted);
	}

	@media (max-width: 720px) {
		.growth-rail {
			grid-template-columns: 1fr;
		}

		.growth-step {
			flex-direction: row;
			text-align: left;
			padding: 1rem 1.15rem;
		}

		.sprite-stage {
			width: 96px;
			flex-shrink: 0;
		}
	}
</style>
