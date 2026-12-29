<script lang="ts">
    import '../app.css';
    // import { MoonIcon, SunIcon } from 'phosphor-svelte';
    import '#lib/assets/themes/mocha.css';
    // import latte from '#lib/assets/themes/latte.css?url';
    import favicon from '#lib/assets/favicon.svg';
    import { DockMenu } from '#lib/components/dock-menu/index.ts';
    import { MenuNav } from '#lib/components/menu-nav/index.ts';
    import { ContactNav } from '#lib/components/contact-nav/index.ts';
    import { Toaster } from '#lib/components/ui/sonner/index.ts';
    import Header from '#lib/components/header/header.svelte';
    import { onMount } from 'svelte';
    import { ResumeButton } from '#lib/components/resume-button/index.ts';
    import { page } from '$app/state';

    let { children, data } = $props();

    let isBlogPost = $derived(page.url.pathname.startsWith('/blog/'));
    let activeSection = $state('About');

    // let theme = $state('dark'); // default matches body class="dark"
    // let themeLink: HTMLLinkElement | null = null;

    // function toggleTheme() {
    // 	theme = theme === 'dark' ? 'light' : 'dark';
    // 	if (themeLink) {
    // 		themeLink.href = theme === 'dark' ? mocha : latte;
    // 	}
    // }

    onMount(() => {
        const sections = ['about', 'projects', 'blog'];
        const sectionTitles: Record<string, string> = {
            about: 'About',
            projects: 'Projects',
            blog: 'Blog'
        };

        // themeLink = document.querySelector('#blog-post');
        // if (!themeLink) {
        // 	themeLink = document.createElement('link');
        // 	themeLink.id = 'blog-theme';
        // 	themeLink.rel = 'stylesheet';
        // 	themeLink.href = theme === 'dark' ? mocha : latte;
        // 	document.head.appendChild(themeLink);
        // }

        const observer = new IntersectionObserver(
            (entries) => {
                let bestSection = null;
                let bestRatio = 0;

                for (const entry of entries) {
                    if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
                        bestRatio = entry.intersectionRatio;
                        bestSection = entry.target.id;
                    }
                }

                if (bestSection) {
                    activeSection = sectionTitles[bestSection];
                }
            },
            {
                threshold: [0.2, 0.4, 0.6, 0.8],
                rootMargin: '-20% 0px -20% 0px'
            }
        );

        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        const mutationObserver = new MutationObserver(() => {
            sections.forEach((id) => {
                const element = document.getElementById(id);

                if (element && !element.hasAttribute('data-observed')) {
                    observer.observe(element);
                    element.setAttribute('data-observed', 'true');
                }
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    });
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    <!-- <script src="https://tweakcn.com/live-preview.min.js"></script> -->
</svelte:head>

<div class="flex min-h-screen flex-col bg-background text-foreground">
    <!-- Header -->
    <div class="fixed z-60 w-full border-b bg-background">
        <div class="mx-auto flex w-full max-w-6xl justify-between">
            <MenuNav {data} active={activeSection} />
            <ContactNav {data} />
        </div>
    </div>

    <!-- Main -->
    <main
        class="sm-pt-header-height-sm mx-auto w-full max-w-6xl flex-1 overflow-x-hidden overflow-y-auto pt-header-height pb-40 md:border-x"
    >
        {@render children?.()}
    </main>

    <!-- Dock Menu -->
    <!--<div
        class="fixed bottom-10 left-1/2 z-50 w-full -translate-x-1/2 bg-linear-to-b from-transparent to-background"
    >
        <DockMenu {data} {activeSection} />
    </div>-->

    <div class="mx-auto w-full max-w-6xl md:border-x">
        <footer
            class="bottom-0 w-full bg-background pb-5 text-center text-sm text-muted-foreground"
        >
            &copy; {new Date().getFullYear()} Cheezecake. All rights reserved.
        </footer>
    </div>

    <Toaster />
</div>
