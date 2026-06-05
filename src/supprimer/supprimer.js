import { supabaseClient, fetchIdees } from "../main";

// ============ SUPPRESSION ============
let deleteId = null;

export async function deleteIdee(id) {
    const { error } = await supabaseClient
        .from('idees')
        .delete()
        .eq('id', id);

    await fetchIdees();
}

export function openDeleteModal(id) {
    deleteId = id;
    document.getElementById("dialog").showModal();
}

export function confirmDelete() {
    if (deleteId) deleteIdee(deleteId);
    document.getElementById("dialog").close();
    deleteId = null;
}

export function cancelDelete() {
    deleteId = null;
    document.getElementById("dialog").close();
}