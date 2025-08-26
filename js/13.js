$(function () {
  $('.gotop').click(function (e) {
    e.preventDefault()
    $('html,body').stop().animate({
      scrollTop: 0
    })

  })
  const arr = ['800px', '2461px', '3498px', '3798px']
  $(window).scroll(function () {
    console.log($(this).scrollTop())

  })
  $('.dot').click(function () {
    const idx = $(this).index(); // 클릭한 dot의 순서
    const section = $('.dotted section').eq(idx); // 해당 인덱스의 section

    $(this).addClass('black').siblings().removeClass('black');
    $('span').removeClass('on')
    $(this).find('span').addClass('on')

    $('html, body').animate({
      scrollTop: arr[idx]
    });

    // 모든 section 내 숨길 대상 초기화
    $('.dotted section .black').hide();

    // 현재 section 안에만 보이게
    section.find('.side-element').show();
  })
  $(function () {
    const arr = [800, 2461, 3498, 3798];

    $(window).scroll(function () {
      const scrollTop = $(this).scrollTop();

      if (scrollTop < 800) {
        // ✅ 800px 아래일 땐 모든 클래스 제거
        $('.dot').removeClass('black');
        $('span').removeClass('on');
        return;
      }

      arr.forEach((scrollY, i) => {
        if (scrollTop >= scrollY - 100) {
          $('.dot').removeClass('black');
          $('.dot').eq(i).addClass('black');

          $('span').removeClass('on');
          $('.dot').eq(i).find('span').addClass('on');
        }
      });

    });
  });
  $('.arrow').click(function () {
    $(this).toggleClass('reserve')
    $('.aaaaa').toggleClass('reverse')
    $('.sectionvisual').toggleClass('reverse')
    $('.testaa1wrapa').toggleClass('reverse')
    $('.testaa1wrap').toggleClass('reverse')
    if ($('.aaaaa').hasClass('reverse') === true) {
      console.log('ddd')
      $('.box01').removeClass('on')
      $('.box02').addClass('on')

    }

    else {
      console.log('XXX')
      $('.box01').addClass('on')
      $('.box02').removeClass('on')
    }
    if ($('.sectionvisual').hasClass('reverse') === true) {
      console.log('aaa')
      $('.sectionvisual').removeClass('reverse');
      $('.sectionvisual').addClass('reverse');

    }
    if ($('.testaa1wrap').hasClass('reverse') === true) {
      console.log('ccc')
      $('.testaa1wrap').removeClass('reverse');
      $('.testaa1wrap').addClass('reverse');
    }
    if ($('.testaa1wrapa').hasClass('reverse') === true) {
      console.log('fff')
      $('.testaa1wrapa').removeClass('reverse');
      $('.testaa1wrapa').addClass('reverse');
    }


  })
  $('.box01').click(function () {
    $('.aaaaa').removeClass('reverse')
    $('.box02').removeClass('on')
    $('.box01').addClass('on')
    $('.sectionvisual').removeClass('reverse')
    $('.testaa1wrap').removeClass('reverse');
    $('.testaa1wrapa').removeClass('reverse');

  })
  $('.box02').click(function () {
    $('.aaaaa').addClass('reverse');
    $('.box01').removeClass('on');
    $('.box02').addClass('on');
    $('.sectionvisual').addClass('reverse');
    $('.testaa1wrap').addClass('reverse');
    $('.testaa1wrapa').addClass('reverse');

    // if ($('.testaa1wrapa').hasClass('reverse') === true) {
    //   console.log('ttt')
    //   $('.testaa1wrapa').removeClass('reverse');
    //   $('.testaa1wrapa').addClass('reverse');
    // }
  })
  $(window).on('scroll', function () {
    if ($(window).scrollTop() > 0) {

      $('.header').addClass('scroll');
    } else {

      $('.header').removeClass('scroll');
    }
  });
})
