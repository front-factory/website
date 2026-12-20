import {
    defineCollection,
    defineContentConfig,
    z
} from '@nuxt/content';

export default defineContentConfig({
    collections: {
        projects: defineCollection({
            type: 'page',
            source: {
                include: 'projects/*.md',
                prefix: '/realisations'
            },
            schema: z.object({
                category: z.enum([
                    'metier',
                    'design-system',
                    'migration-audit'
                ]),
                type: z.string(),
                year: z.string(),
                summary: z.string(),
                lead: z.string().default('[Le projet en une phrase : pour qui, quoi, et le résultat obtenu.]'),
                client: z.string(),
                role: z.string(),
                duration: z.string(),
                stack: z.array(z.string()),
                stackText: z.string().optional(),
                cover: z.string().optional(),
                gallery: z.array(z.string()).optional(),
                challenges: z.array(z.string()),
                actions: z.array(z.string()),
                results: z.array(z.object({
                    value: z.string(),
                    label: z.string()
                })),
                featured: z.boolean().default(false),
                order: z.number()
            })
        }),
        clients: defineCollection({
            type: 'data',
            source: 'clients.yml',
            schema: z.object({
                items: z.array(z.object({
                    name: z.string()
                }))
            })
        }),
        experience: defineCollection({
            type: 'data',
            source: 'experience.yml',
            schema: z.object({
                items: z.array(z.object({
                    years: z.string(),
                    role: z.string(),
                    company: z.string()
                }))
            })
        }),
        legal: defineCollection({
            type: 'page',
            source: 'legal.md',
            schema: z.object({
                updated: z.string()
            })
        })
    }
});
