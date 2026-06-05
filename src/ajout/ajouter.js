import { genericCategorie } from "../ia_categorie/ia_categorie";
import { supabaseClient, fetchIdees } from "../main";

// ============ AJOUT IDÉE ============
export async function addIdee(data) {
    const tempIdee = {
        titre: data.titre,
        categorie: 'en-attente',
        description: data.description,
    };
    
    const { data: insertedData, error } = await supabaseClient
        .from('idees')
        .insert([tempIdee])
        .select();

    if (error) throw error;

    genericCategorie(data.titre, data.description)
        .then(async (categorie) => {
            await supabaseClient
                .from('idees')
                .update({ categorie })
                .eq('id', insertedData[0].id);
            await fetchIdees();
        })
        .catch(() => {}); // Échec silencieux pour ne pas perturber l'utilisateur

    return insertedData;
}