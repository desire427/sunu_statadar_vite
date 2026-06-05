// ============ VALIDATION SÉMANTIQUE ============
export async function verifierSens(titre, description) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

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
                        content: `Tu es un validateur de contenu. Réponds UNIQUEMENT avec "VALIDE" ou "INVALIDE".
                        Un texte est INVALIDE s'il est :
                        - Du charabia sans sens (ex: "ewrexer", "ssss", "abc123")
                        - Trop vague (ex: "idée", "truc", "chose")
                        - Un test évident

                        Réponds "VALIDE" seulement si le texte décrit une vraie idée/action/projet.`
                    },
                    {
                        role: "user",
                        content: `Titre: "${titre}"\nDescription: "${description}"\n\nCe texte a-t-il du sens ?`
                    }
                ]
            })
        });

        clearTimeout(timeout);

        if (!response.ok) return false;

        const result = await response.json();
        // On récupère uniquement le premier mot pour éviter les phrases explicatives de l'IA
        const reponse = result.choices[0].message.content.trim().toUpperCase().split(/\s+/)[0];
        
        // Utilisation d'une égalité stricte car "INVALIDE" contient "VALIDE"
        return reponse === "VALIDE";

    } catch (e) {
        return true;
    }
}


// ============ FORMULAIRE ============
export function getForm(form) {
    const formData = new FormData(form);
    const titre = formData.get("titre")?.toString().trim();
    const description = formData.get("description")?.toString().trim();

    if (!titre || titre.length < 5) {
        throw new Error("Le titre doit contenir au moins 5 caractères");
    }
    if (!description || description.length < 15) {
        throw new Error("La description doit contenir au moins 15 caractères");
    }

    return { titre, description };
}