import { CATEGORIES } from "../main";

// ============ IA CATÉGORISATION ============
export async function genericCategorie(titre, description) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${import.meta.env.VITE_IA_KEY}`,
                "Content-Type": "application/json"
            },
            signal: controller.signal,
            body: JSON.stringify({
                model: "openai/gpt-oss-120b",
                messages: [
                    {
                        role: "system",
                        content: `Tu catégorises des idées étudiantes. Réponds UNIQUEMENT avec UN mot parmi: pedagogie, evenement, vie-de-campus, amelioration. Pas de ponctuation, pas d'explication.`
                    },
                    {
                        role: "user",
                        content: `Titre: ${titre}\nDescription: ${description}`
                    }
                ]
            })
        });

        clearTimeout(timeout);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        let raw = result.choices[0].message.content
            .trim()
            .toLowerCase()
            .replace(/[.,;:!?]/g, '')
            .replace(/\s+/g, '-');

        if (raw.includes('pedagogie') || raw.includes('pédagogie')) return CATEGORIES.PEDAGOGIE;
        if (raw.includes('evenement') || raw.includes('événement') || raw.includes('event')) return CATEGORIES.EVENEMENT;
        if (raw.includes('campus') || raw.includes('vie-etudiante')) return CATEGORIES.CAMPUS;
        
        return CATEGORIES.AMELIORATION; // Fallback si le mot n'est pas reconnu

    } catch (e) {
        return CATEGORIES.AMELIORATION;
    }
}