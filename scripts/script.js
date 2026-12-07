const botao = document.getElementById('botao-tema');
const body = document.body;

const temasalvo = localStorage.getItem('tema');
temaEscuro(temasalvo === 'escuro');

function temaEscuro(tipo) {
    if (tipo === true) {
        body.classList.add('escuro');
        botao.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        body.classList.remove('escuro');
        botao.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}


botao.addEventListener('click', (e) => {
    e.preventDefault();

    const isescuro = body.classList.toggle('escuro');

    temaEscuro(isescuro);

    localStorage.setItem('tema', isescuro ? 'escuro' : 'claro');
});


const navLinks = document.querySelectorAll(
    '#menu ul a[href^="#"]:not(#botao-tema)'
);

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        if (destino) {
            const headerHeight = document.querySelector('header').offsetHeight;

            const targetPosition =
                destino.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                20;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

