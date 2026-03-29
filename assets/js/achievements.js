function openModal(id) {
    const modal = document.getElementById(id);
    modal.classList.add("show");
}

function closeModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove("show");
}
window.onclick = function (event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}