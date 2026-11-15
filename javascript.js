let button = document.querySelectorAll('button');

button.forEach(btn => {
    if (btn.className == 'level') {
        btn.addEventListener('mouseenter', e => {
            let modal = e.target.nextElementSibling;
            modal.style.display = 'block';
        })
        btn.addEventListener('mouseleave', e => {
            let modal = e.target.nextElementSibling;
            modal.style.display = 'none';
        })
    }
})