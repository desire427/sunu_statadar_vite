import { idees } from "../main";

// ============ MODIFICATION ============
export function editIdee(id) {
    const idee = idees.find(item => item.id === id);
    if (!idee) return;

    document.getElementById("editId").value = idee.id;
    document.getElementById("editTitre").value = idee.titre;
    document.getElementById("editCategorie").value = idee.categorie;
    document.getElementById("editDescription").value = idee.description;
    document.getElementById("editDialog").showModal();
}
