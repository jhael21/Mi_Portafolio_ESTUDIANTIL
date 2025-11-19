function previewFile(event, previewId) {
    const preview = document.getElementById(previewId);
    preview.innerHTML = '';
    const file = event.target.files[0];
    if (file) {
        if (file.type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(file);
            preview.appendChild(img);
        } else {
            const p = document.createElement('p');
            p.textContent = `Archivo cargado: ${file.name}`;
            preview.appendChild(p);
        }
    }
}
// Alternar tema oscuro
const btn = document.getElementById('toggle-theme');
btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});
