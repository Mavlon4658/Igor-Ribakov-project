const bodyHidden = () => {
    document.querySelector('body').style.overflow = 'hidden';
}

const bodyVisible = () => {
    document.querySelector('body').style.overflow = 'visible';
}

const phoneInp = document.querySelectorAll('input[type="tel"]');

if (phoneInp.length) {
    phoneInp.forEach(el => {
        IMask(el, {
            mask: '+{7}(000) 000-00-00',
        })
    });
}

const reviewSwp = new Swiper('.review-swp', {
    slidesPerView: 'auto',
    spaceBetween: 40,
    breakpoints: {
        850: {
            spaceBetween: '120rem',
        }
    },
    navigation: {
        nextEl: '.review .btn-next',
        prevEl: '.review .btn-prev',
    }
})