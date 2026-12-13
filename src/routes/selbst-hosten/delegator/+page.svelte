<script lang="ts">
	import ContentArticle from '#lib/components/content/ContentArticle.svelte';
	import { pageById } from '#lib/site/pages';

	let { data } = $props();
</script>

<ContentArticle
	content={data.content}
	page={pageById('selfHostDelegator')}
	article
	eyebrow="DELEGATOR"
/>
