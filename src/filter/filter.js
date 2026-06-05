import { idees, afficherCartes } from "../main";
import { supabaseClient } from "../main";

// ============ FILTRES ============
export function filtreCategorie() {
    const boutons = document.querySelectorAll(".btn-filtre");

    boutons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const valeur = btn.dataset.categorie;

            boutons.forEach((b) => {
                b.classList.remove("bg-green", "text-black", "font-bold");
                b.classList.add("bg-[#111a2e]", "border", "border-[#26324a]");
            });

            btn.classList.add("bg-green", "text-black", "font-bold");
            btn.classList.remove("bg-[#111a2e]", "border", "border-[#26324a]");

            if (valeur === "tout") {
                afficherCartes(idees);
            } else {
                const resultat = idees.filter((idee) => idee.categorie === valeur);
                afficherCartes(resultat);
            }
        });
    });
}