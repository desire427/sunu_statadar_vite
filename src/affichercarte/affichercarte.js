import { supabaseClient, idees, escapeHtml } from "../main";

// ============ AFFICHAGE ============
export function afficherCartes(data = idees) {
    const cards = document.getElementById("card");
    const total = document.getElementById("Total_idee");

    if (!data.length) {
        cards.innerHTML = `<p class="text-gray-500 text-center col-span-full py-8">Aucune idée pour le moment</p>`;
        total.textContent = 0;
        return;
    }

    cards.innerHTML = data.map((idee) => `
        <div class="bg-[#111a2e] border border-[#26324a] p-4 rounded-xl">
            <span class="text-orange-400 text-xs font-bold">
                ${(idee.categorie || 'non-classé').toUpperCase().replace(/-/g, ' ')}
            </span>
            <h3 class="font-bold mt-2 text-white">${escapeHtml(idee.titre)}</h3>
            <p class="text-gray-400 text-sm mt-1">${escapeHtml(idee.description)}</p>
            <p class="text-gray-500 text-xs mt-2">
                ${idee.created_at ? new Date(idee.created_at).toLocaleDateString() : ''}
            </p>
            <div class="flex gap-2 mt-3">
                <button onclick="editIdee(${idee.id})" class="rounded-md px-2.5 py-1.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20">
                    Modifier
                </button>
                <button onclick="openDeleteModal(${idee.id})" class="rounded-md px-2.5 py-1.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20">
                    Supprimer
                </button>
            </div>
        </div>
    `).join("");

    total.textContent = data.length;
}