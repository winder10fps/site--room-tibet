$('.burger').on('click', function (e) {
    e.preventDefault()
    $('.header__top').toggleClass('header__top--open')
    $('.overlay').toggleClass('overlay--show')
    $('body').toggleClass('body-no-scroll')
    $('.burger').toggleClass('burger--active')
})

$('.overlay').on('click', function (e) {
    // Проверяем, что кликнули именно на overlay, а не на его дочерние элементы
    if (e.target === this) {
        $('.header__top').removeClass('header__top--open')
        $('.overlay').removeClass('overlay--show')
        $('body').removeClass('body-no-scroll')
        $('.burger').removeClass('burger--active')
    }
})

// Дополнительно: закрытие при клике на ссылки в меню (опционально)
$('.header__nav-link').on('click', function () {
    $('.header__top').removeClass('header__top--open')
    $('.overlay').removeClass('overlay--show')
    $('body').removeClass('body-no-scroll')
    $('.burger').removeClass('burger--active')
})