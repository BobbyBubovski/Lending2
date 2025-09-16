$(function(){
    
    $(".menu a, .footer__logo").on("click", function (event) {
        //отменяем стандартную обработку нажатия по ссылке
        event.preventDefault();

        //забираем идентификатор бока с атрибута href
        var id  = $(this).attr('href'),

        //узнаем высоту от начала страницы до блока на который ссылается якорь
            top = $(id).offset().top;
        
        //анимируем переход на расстояние - top за 1500 мс
        $('body,html').animate({scrollTop: top}, 1500);
    });
    
    
    
    $('.blog__slider-items').slick({
        dots: true,
        arrows: false
    });

    $('.menu__button, .menu a').on('click', function(){
        $('.header__top-inner').toggleClass ('header__top-inner--active');
    });

    var mixer = mixitup('.gallery__content')

});