<script lang="ts">
    import { NewspaperIcon, CodeIcon, UserIcon } from 'phosphor-svelte';

    import Button from '#lib/components/ui/button/button.svelte';

    import type { Navs, NavItem, PageNav } from '#lib/types.ts';
    import * as NavURL from '#lib/constants/navigation.ts';

    import { cn } from '#lib/utils.js';

    interface Props {
        data?: { form: any };
        active?: string;
    }

    let { data, active = 'About' }: Props = $props();

    let currentSection = $derived(active);

    let isContactModalOpen = $state(false);

    const navigationConfig: Navs = {
        navbar: [
            { label: 'About', icon: UserIcon, type: 'page' },
            { label: 'Projects', icon: CodeIcon, type: 'page' },
            { label: 'Blog', icon: NewspaperIcon, type: 'page' }
        ]
    };

    const sectionToHash: Record<string, string> = {
        About: NavURL.NAV_ABOUT,
        Projects: NavURL.NAV_PROJECTS,
        Blog: NavURL.NAV_BLOG
    };

    function isActiveNavItem(item: NavItem): boolean {
        return isPageNav(item) && item.label === currentSection;
    }

    function isPageNav(item: NavItem): item is PageNav {
        return item.type === 'page';
    }
</script>

<div
    class="flex flex-row items-center justify-center overflow-hidden"
>
    {#each navigationConfig.navbar as navItem (navItem.label)}
        {const isActive = $derived(isActiveNavItem(navItem))}
        <Button
            variant="outline"
            size="lg"
            class={cn('rounded-none border-foreground text-foreground', isActive && 'shadow-[inset_0_-4px_0_var(--color-pink-200)] border-pink-200')}
            aria-label={navItem.label}
            href={sectionToHash[navItem.label]}
        >
            {navItem.label}
        </Button>
    {/each}
</div>
