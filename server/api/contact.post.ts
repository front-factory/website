import { PROJECT_TYPES } from '#shared/utils/contact';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(value: unknown, max: number): string | null {
    if (typeof value !== 'string') {
        return null;
    }

    const trimmed = value.trim();

    return trimmed.length <= max ? trimmed : null;
}

export default defineEventHandler(async (event) => {
    const body = await readBody<Record<string, unknown>>(event) ?? {};

    // Honeypot: bots fill the hidden field, pretend it worked and send nothing.
    if (body.website) {
        return {
            ok: true
        };
    }

    const name = text(body.name, 100);
    const email = text(body.email, 254);
    const company = text(body.company ?? '', 100);
    const message = text(body.message, 5000);
    const type = (PROJECT_TYPES as readonly unknown[]).includes(body.type) ? body.type as string : null;

    if (!name || !email || !EMAIL_PATTERN.test(email) || company === null || !message || !type) {
        throw createError({
            statusCode: 422,
            message: 'Les informations saisies sont invalides.'
        });
    }

    const { resendApiKey, contactFrom, contactTo } = useRuntimeConfig(event);

    if (!resendApiKey || !contactTo) {
        throw createError({
            statusCode: 500,
            message: 'L’envoi du message est indisponible.'
        });
    }

    const companySuffix = company ? ` (${company})` : '';

    const details = [
        `Nom : ${name}`,
        `Email : ${email}`,
        ...company
            ? [
                `Entreprise : ${company}`
            ]
            : []
    ];

    try {
        await $fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${resendApiKey}`
            },
            body: {
                from: contactFrom,
                to: contactTo,
                reply_to: email,
                subject: `${type} — ${name}${companySuffix}`,
                text: [
                    message,
                    '',
                    ...details
                ].join('\n')
            }
        });
    } catch {
        throw createError({
            statusCode: 502,
            message: 'L’envoi du message a échoué.'
        });
    }

    return {
        ok: true
    };
});
