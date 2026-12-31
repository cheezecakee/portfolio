<script lang="ts">
    import * as Form from '#lib/components/ui/form/index.js';
    import * as Select from '#lib/components/ui/select/index.js';
    import { Input } from '#lib/components/ui/input/index.js';
    import { Textarea } from '#lib/components/ui/textarea/index.js';
    import { toast } from 'svelte-sonner';

    import { superForm } from 'sveltekit-superforms';
    import { zod4Client } from 'sveltekit-superforms/adapters';
    import { FormSchema, Subjects } from './contact-schema';
    import ShineBorder from '#lib/components/ui/shine-border/shine-border.svelte';

    let { data } = $props();

    const form = superForm(data.form, {
        validators: zod4Client(FormSchema),
        SPA: true,
        onUpdate: async ({ form }) => {
            if (!form.valid) {
                toast.error('Please fix the errors in the form.');
                return;
            }

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(form.data)
                });

                const result = await response.json();

                if (response.ok) {
                    toast.success('Message sent successfully!');
                } else {
                    toast.error(result.error || 'Failed to send message');
                }
            } catch {
                toast.error('Network error. Please try again.');
            }
        }
    });

    const { form: formData, enhance } = form;
</script>

<form method="POST" use:enhance class="">
    <!-- Name -->
    <Form.Field {form} name="name" class="space-y-0 border-b">
        <Form.Control>
            {#snippet children({ props })}
                <div class="flex flex-col gap-1">
                    <Form.Label class="flex-col items-start p-4 text-xs font-medium tracking-wider"
                        >Name
                        <Input
                            {...props}
                            bind:value={$formData.name}
                            placeholder="Your name"
                            class="w-full rounded-none border-0 px-0 focus-visible:ring-0 dark:bg-transparent"
                        />
                    </Form.Label>
                </div>
            {/snippet}
        </Form.Control>
        <Form.FieldErrors class="px-4 pb-4 empty:hidden" />
    </Form.Field>

    <!-- Email -->
    <Form.Field {form} name="email" class="space-y-0 border-b ">
        <Form.Control>
            {#snippet children({ props })}
                <div class="flex flex-col gap-1">
                    <Form.Label class="flex-col items-start p-4 text-xs font-medium tracking-wider"
                        >Email
                        <Input
                            {...props}
                            type="email"
                            bind:value={$formData.email}
                            placeholder="your.email@example.com"
                            class="w-full rounded-none border-0 px-0 focus-visible:ring-0 dark:bg-transparent"
                        />
                    </Form.Label>
                </div>
            {/snippet}
        </Form.Control>
        <Form.FieldErrors class="px-4 pb-4 empty:hidden" />
    </Form.Field>

    <!-- Subject -->
    <Form.Field {form} name="subject" class="space-y-0 border-b p-4">
        <Form.Control>
            {#snippet children({ props })}
                <div class="flex flex-col gap-1">
                    <Form.Label class="text-xs font-medium tracking-wider select-none"
                        >Subject
                    </Form.Label>
                    <Select.Root type="single" bind:value={$formData.subject} name={props.name}>
                        <Select.Trigger
                            {...props}
                            class="w-full rounded-none border-0 px-0 focus-visible:ring-0 dark:bg-transparent dark:hover:bg-transparent"
                        >
                            {$formData.subject || 'Select a subject'}
                        </Select.Trigger>
                        <Select.Content
                            class="rounded-none data-[state=closed]:animate-none data-[state=open]:animate-none"
                        >
                            {#each Object.entries(Subjects) as [key, value] (key)}
                                <Select.Item class="rounded-none" {value}>
                                    {value}
                                </Select.Item>
                            {/each}
                        </Select.Content>
                    </Select.Root>
                </div>
            {/snippet}
        </Form.Control>
        <Form.FieldErrors class="px-4 pb-4 empty:hidden" />
    </Form.Field>

    <!-- Message -->
    <Form.Field {form} name="message" class="space-y-0 border-b">
        <Form.Control>
            {#snippet children({ props })}
                <div class="flex flex-col gap-1">
                    <Form.Label class="flex-col items-start p-4 text-xs font-medium tracking-wider"
                        >Message
                        <Textarea
                            {...props}
                            bind:value={$formData.message}
                            placeholder="Your message..."
                            rows={5}
                            class="w-full rounded-none border-0 px-0 focus-visible:ring-0 dark:bg-transparent"
                        />
                    </Form.Label>
                </div>
            {/snippet}
        </Form.Control>
        <Form.FieldErrors class="px-4 pb-4 empty:hidden" />
    </Form.Field>

    <Form.Button class="h-12 w-full rounded-none border-0 bg-primary text-primary-foreground hover:bg-primary/80">Send</Form.Button>
</form>
