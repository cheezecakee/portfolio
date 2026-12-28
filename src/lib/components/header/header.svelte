<script lang="ts">
	import { MorphingText } from '#lib/components/magic/morphing-text/index.ts';

	let { currentTitle = 'Home' } = $props();
</script>

<MorphingText texts={[currentTitle]} />
