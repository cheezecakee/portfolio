<script lang="ts">
	import {
		GithubLogoIcon,
		LinkedinLogoIcon,
		ChatTextIcon
	} from 'phosphor-svelte';

    import Button from '#lib/components/ui/button/button.svelte';

	import { ContactModal } from '#lib/components/contact/index.ts';
    import { ResumeButton } from '#lib/components/resume-button/index.ts';

    import type { Navs, NavItem } from '#lib/types.ts';
    import * as NavURL from '#lib/constants/navigation.ts';

    import { cn } from '#lib/utils.js';

    interface Props {
        data?: { form: any };
    }

    let { data  }: Props = $props();

    let isContactModalOpen = $state(false);

	const navigationConfig: Navs = {
		contact: [
			{ label: 'Email', icon: ChatTextIcon, href: NavURL.EMAIL_URL, type: 'modal' },
			{ label: 'Github', icon: GithubLogoIcon, href: NavURL.GITHUB_URL, type: 'external' },
			{ label: 'LinkedIn', icon: LinkedinLogoIcon, href: NavURL.LINKEDIN_URL, type: 'external' }
		]
	};

	function handleNavigationClick(item: NavItem) {
		 if (item.type === 'external') {
			window.open(item.href, '_blank', 'noopener,noreferrer');
		} else if (item.type === 'modal' && item.label === 'Email') {
			isContactModalOpen = true;
		}
	}
</script>

<div
    class="flex flex-row items-center justify-center overflow-hidden"
>
	{#each navigationConfig.contact as contactItem (contactItem.label)}
		{const Icon = $derived(contactItem.icon)}
        <Button
            variant="outline"
            size="lg" 
            class='rounded-none border-foreground text-foreground hover:border-foreground/30 md:w-14'
            aria-label={contactItem.label}
            onclick={() => handleNavigationClick(contactItem)}
        >
            <Icon size={40} class="text-white"/>
        </Button>
    {/each}

    <ResumeButton />
</div>

<ContactModal bind:open={isContactModalOpen} data={data ?? { form: null }} />
