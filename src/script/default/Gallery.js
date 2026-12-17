const preview = document.querySelector('dialog');
const fullImage = preview.querySelector('img');

document.querySelectorAll('.screenshot-container button').forEach(button => {
    button.addEventListener('click', () => {
        const image = button.querySelector('img');
        fullImage.src = image.src;
        fullImage.alt = image.alt;
        preview.showModal();
    });
});

preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
});
