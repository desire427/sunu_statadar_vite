import { createClient } from '@supabase/supabase-js';
import { verifierSens, getForm } from './validation/validation';
import { addIdee } from './ajout/ajouter';
import { filtreCategorie } from './filter/filter';
import { editIdee } from './modifier/modifier';
import { openDeleteModal, confirmDelete, cancelDelete } from './supprimer/supprimer';
import { afficherCartes } from './affichercarte/affichercarte';
export { afficherCartes };
// Configuration Supabase
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export let idees = [];

export const CATEGORIES = {
    PEDAGOGIE: 'pedagogie',
    EVENEMENT: 'evenement',
    CAMPUS: 'vie-de-campus',
    AMELIORATION: 'amelioration'
};


export function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============ CHARGEMENT ============
export async function fetchIdees() {
    const { data, error } = await supabaseClient
        .from('idees')
        .select('*')
        .order('created_at', { ascending: false });
    
    if (error) return;
    idees = data;
    afficherCartes(idees);
}



// ============ FORMULAIRE SUBMIT ============
document.getElementById("form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const bouton = document.getElementById("btnPublier");
    bouton.disabled = true;
    bouton.textContent = "Vérification...";

    try {
        const data = getForm(e.target);
        
        bouton.textContent = "Vérification IA...";
        const aDuSens = await verifierSens(data.titre, data.description);
        
        if (!aDuSens) {
            alert("Le titre ou la description n'a pas de sens. Veuillez décrire une vraie idée.");
            return; // Interrompt l'exécution pour empêcher addIdee()
        }

        bouton.textContent = "Publication...";
        await addIdee(data);
        e.target.reset();
        await fetchIdees();
        
    } catch (e) {
        alert(e.message);
    } finally {
        bouton.disabled = false;
        bouton.textContent = "Publier";
    }
});



function closeEditModal() {
    document.getElementById("editDialog").close();
}

document.getElementById("editForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = Number(document.getElementById("editId").value);
    const titre = document.getElementById("editTitre").value.trim();
    const categorie = document.getElementById("editCategorie").value;
    const description = document.getElementById("editDescription").value.trim();

    if (!titre || !description) {
        alert("Tous les champs sont requis");
        return;
    }

    const { error } = await supabaseClient
        .from('idees')
        .update({ titre, categorie, description })
        .eq('id', id);
    
    await fetchIdees();
    document.getElementById("editDialog").close();
});

// Rendre les fonctions accessibles au HTML (onclick)
window.editIdee = editIdee;
window.openDeleteModal = openDeleteModal;
window.confirmDelete = confirmDelete;
window.cancelDelete = cancelDelete;

// ============ INIT ============
fetchIdees();
filtreCategorie();