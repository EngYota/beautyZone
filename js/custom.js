(function($) {

  "use strict";
  /* jshint validthis: true */
  
  /*VARIABLES*/
  var $carousel = $("#mycarousel"),
      $carouselCaption = $(".carousel-caption"),
      counter = 0,
      firstTl,
      secondTl;

  /*INITIALIZE CAROUSEL*/
  $carousel.carousel({
    interval: false
  });

  /*FIRST TIMELINE*/
  function firstTimeline() {
    var tl = new TimelineLite(); 
    tl
      .to(".first .carousel-caption", 0.1, {opacity: 1})
      .from(".slider .pc", 1, { y: -300, opacity: 0, ease: Power4.easeOut})
      .from(".app-slider .cos", 0.7, { y:-300, opacity: 0, ease: Power2.easeOut})
      .from(".app-slider .cosmat", 0.7, { y:300, opacity: 0, ease: Power2.easeOut})
	  .from(".app-slider .pc-wrapper", 1, { y: 300, opacity: 0, ease: Power4.easeOut})
	  .from(".design-slider .pc", 1, { y: 300, opacity: 0, ease: Power2.easeOut})
      .from(".first .keyboard", 1, { y: 300, opacity: 0, ease: Power2.easeOut}, "-=1")
	  .from(".design-slider .shape1", 1, { y: 300, opacity: 0, ease: Power2.easeOut}, "-=1")
	  .from(".design-slider .shape2", 1, { y: 300, opacity: 0, easeInOut:Bounce.easeOut}, "-=1")
	  .from(".first .search", 1, { y: 300, opacity: 0, easeInOut:Bounce.easeOut}, "-=1")
      .staggerFrom(".first .list li", 0.75, {opacity: 0, cycle: {x: [-200, 200]}, ease: Power2.easeOut}, 0.15, "-=0.5" )
      .from(".slider .desc", 0.7, {x: 500, opacity: 0, ease: Power4.easeOut}, "-=0.5" )
	  .from(".app-slider .desc", 0.7, {x: 500, opacity: 0, ease: Power4.easeOut}, "-=0.5" )
	  .from(".design-slider .desc", 0.7, {x: 500, opacity: 0, ease: Power4.easeOut}, "-=0.5" )
      .from(".slider .title", 0.7, {x: -500, opacity: 0, ease: Power2.easeOut}, "-=0.7" )
	  .from(".app-slider .title", 0.7, {x: -500, opacity: 0, ease: Power2.easeOut}, "-=0.7" )
	  .from(".design-slider .title", 0.7, {x: -500, opacity: 0, ease: Power2.easeOut}, "-=0.7" )
      .from(".slider .descript", 0.7, {scale: 0.01, ease: Power4.easeOut})
	  .from(".app-slider .descript", 0.2, {scale: 0.01, ease: Power4.easeOut})
	  .from(".design-slider .descript", 0.7, {scale: 0.01, ease: Power4.easeOut})
      .from(".slider a", 0.7, { y: -700, autoAlpha: 0, ease: Bounce.easeOut}, "-=0.3")
	  .from(".app-slider .buttons a", 0.7, { y: -700, autoAlpha: 0, ease: Bounce.easeOut}, "-=1")
	  .from(".design-slider .buttons a", 0.7, { y: -700, autoAlpha: 0, ease: Bounce.easeOut}, "-=1");

    return tl;
  }

  /*SECOND TIMELINE*/
  function secondTimeline() {
    var tl = new TimelineLite({onComplete: allDone}); 
    tl
      .from(".second .title", 0.5, { y: -400, opacity: 0, ease: Sine.easeInOut})
      .staggerFrom(".second .cms-wrapper", 0.5, {scale: 0, rotation: 180, ease: Power2.easeInOut, onComplete: completeFunc}, 1.2);
    return tl;
  }

  /*THIS FUNCTION IS CALLED WHEN THE ANIMATION FOR EACH OF THE ".second .cms-wrapper" ELEMENTS FINISHES*/
  function completeFunc() {
    var $this = $(this.target),
        $info = $this.find(".info"),
        $front = $this.find(".front"),
        $back = $this.find(".back");

    TweenLite.to($front, 0.3, {display: "none", scale: 0});
    TweenLite.to($back, 0.3, {display: "block", scale: 1, delay: 0.3});
    TweenLite.to($info, 0.3, {opacity: 1, y: 0, delay: 0.3});
  }

  /*THIS FUNCTION IS CALLED WHEN THE SECOND TIMELINE'S ANIMATION FINISHES*/
  function allDone() {
    TweenLite.to(".second .source", 0.3, {autoAlpha: 1, delay: 1});  
  }

  /*RUN FIRST TIMELINE ON PAGE LOAD*/
  $(window).on("load", function() {
    firstTl = firstTimeline();
  });

  /*RUN TIMELINE WHEN EACH OF THE SLIDES IS LOADED*/
  $carousel.on("slid.bs.carousel", function (e) {
    TweenLite.to($carouselCaption, 0.1, {opacity: 1});
    var slideId = e.relatedTarget.id;
    if(slideId === "1") {
      firstTl.restart();
      secondTl.pause();
    } else if(slideId === "2") {
      if(counter === 0) {
        secondTl = secondTimeline();
      } else {
        TweenLite.set([".second .front", ".second .back", ".second .info", ".second .source"], {clearProps:"all"});
        secondTl.restart();
      }
      counter++;
    }
  });

  /*RUN TWEEN AS YOU LEAVE EACH OF THE SLIDES*/
  $carousel.on("slide.bs.carousel", function() {
    TweenLite.to($carouselCaption, 0.1, {opacity: 0});
  });

  /*KEYBOARD NAVIGATION*/
  $(document).keyup(function(e) {
    if(e.which === 39) {
      $carousel.carousel("next");
    } else if(e.which === 37) {
      $carousel.carousel("prev");
    } 
  });

$("#close-sidebar").click(function() {
  $(".page-wrapper").removeClass("toggled");
});
$("#show-sidebar").click(function() {
  $(".page-wrapper").addClass("toggled");
});

/*--Header Search------------------------*/
	var searchToggle = $('.search-toggle');
	var searchWrap = $('.header-search-wrap');

	searchToggle.on('click', function() {

		if (!$(this).hasClass('active')) {
			$(this).addClass('active');
			searchWrap.addClass('active');
		} else {
			$(this).removeClass('active');
			searchWrap.removeClass('active');
		}

	});
	
        $('.owl-carousel.slider').owlCarousel({
            loop: true,
            margin: 10,
            nav: true,
            dots: true,
            rtl:true,
            responsive: {
                0: {
                    items: 1,
                    nav: true,
                    dots: true
                },
                600: {
                    items: 1,
                    nav: true
                },
                1000: {
                    items: 1,
                    nav: true,
                    dots: true
                }
            }
        });
        $('.owl-carousel.clients').owlCarousel({
            loop: true,
            margin: 10,
            nav: false,
            dots: false,
            rtl:true,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 3
                },
                1000: {
                    items: 6
                }
            }
        });
    $('.owl-carousel.feature').owlCarousel({
			loop: true,
			margin: 10,
			nav: false,
			dots: true,
            rtl:true,
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 3
				},
				1000: {
					items: 5
				}
			}
		});
        $('.owl-carousel').owlCarousel({
            loop: true,
            margin: 10,
            nav: true,
            dots: false,
            rtl:true,
            responsive: {
                0: {
                    items: 1,
                    nav: true
                },
                600: {
                    items: 1,
                    nav: true
                },
                1000: {
                    items: 1,
                    nav: true
                }
            }
        });
        $(document).ready(function () {
            $(window).scroll(function () {
                if ($(this).scrollTop() > 100) {
                    $('#scrollUp').fadeIn();
                } else {
                    $('#scrollUp').fadeOut();
                }
            });

            //Click event to scroll to top
            $('#scrollUp').click(function () {
                $('html, body').animate({
                    scrollTop: 0
                }, 800);
                return false;
            });

        });

        $(window).ready(function () {
            var init = function () {
                popup();
                readProductData();
            };
            var isDone = true;
            var popup = function () {
                $('.btn-view').on('click', function () {
                    $('#quick-view-pop-up').fadeToggle();
                    $('#quick-view-pop-up').css({
                        "top": "20%",
                        "left": "35%"
                    });
                    $('.mask').fadeToggle();
                });
                $('.mask').on('click', function () {
                    $('.mask').fadeOut();
                    $('#quick-view-pop-up').fadeOut();
                });
                $('.close').on('click', function () {
                    $('.mask').fadeOut();
                    $('#quick-view-pop-up').fadeToggle();
                });
               
            };
            var readProductData = function () {
                $.getJSON("winners.json", function (result) {
                    $.each(result, function (val) {
                        console.log(val.key);
                    });
                });
            };
            init();
        });

        $('.login-close').on('click', function () {
            $('#login').fadeToggle();
                });
        $('.register-close').on('click', function () {
            $('#register').fadeToggle();
                });
         $('.password-close').on('click', function () {
            $('#forget-password').fadeToggle();
                });
    
    	$(window).load(function() {
			$("#slider-range").slider({
				range: true,
				min: 0,
				max: 1000,
				values: [100, 900],
				slide: function(event, ui) {
					$("#amount").val("$" + ui.values[0] + " - $" + ui.values[1]);
				}
			});
			$("#amount").val("$" + $("#slider-range").slider("values", 0) + " - $" + $("#slider-range").slider("values", 1));


		});


})(jQuery);


