// Contact : ouvre le client mail avec le message pré-rempli
const form = document.querySelector('.form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(form);
        const subject = encodeURIComponent(`Contact portfolio — ${f.get('nom')}`);
        const body = encodeURIComponent(`${f.get('message')}\n\n${f.get('nom')} <${f.get('email')}>`);
        window.location.href = `mailto:${form.dataset.mail}?subject=${subject}&body=${body}`;
        form.querySelector('.form-ok').hidden = false;
    });
}
