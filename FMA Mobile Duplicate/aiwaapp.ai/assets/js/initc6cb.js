(function(c){
     "use strict";
     c = {};
	$(function() {
        $(".preloader").fadeOut()
    });
    var o = function() {
        var o = 390,
            n = (window.innerHeight > 0 ? window.innerHeight : this.screen.height) - 1;
        n -= o, 1 > n && (n = 1), n > o && $(".page-wrapper").css("min-height", n + "px")
    };
    $(window).ready(o), $(window).on("resize", o), $(function() {
        $('[data-toggle="tooltip"]').tooltip()
    }), $(function() {
        $('[data-toggle="popover"]').popover()
    }), jQuery(document).on("click", ".mega-dropdown", function(o) {
        o.stopPropagation()
    }), jQuery(document).on("click", ".navbar-nav > .dropdown", function(o) {
        o.stopPropagation()
    }), $(".dropdown-submenu").click(function() {
        $(".dropdown-submenu > .dropdown-menu").toggleClass("show")
    }), $("body").trigger("resize");
    var n = $(window);
    n.on("load", function() {
        var o = n.scrollTop(),
            e = $(".topbar");
        o > 100 ? e.addClass("fixed-header animated slideInDown") : e.removeClass("fixed-header animated slideInDown")
    }), $(window).scroll(function() {
        $(window).scrollTop() >= 200 ? ($(".topbar").addClass("fixed-header animated slideInDown"), $(".bt-top").addClass("visible")) : ($(".topbar").removeClass("fixed-header animated slideInDown"), $(".bt-top").removeClass("visible"))
    }),$(".bt-top").on("click", function(o) {
        o.preventDefault(), $("html,body").animate({
            scrollTop: 0
        }, 700)
    })
	 $('.count-up').counter();
  $(document).ready(function () {
	$('div[block-type=nav] a.navbar-toggler').on('click',function(e){
		e.preventDefault();
		e = $(this);
		if(e.is('.nav-open')){
			e.parents('div[block-type=nav]').find('.full-nav:first').addClass('show');
		}else{
			e.parents('div[block-type=nav]').find('.full-nav:first').removeClass('show');
		}
	})
  //Initialization
  Waves.attach('.btn:not(.no-waves), .btn-floating:not(.no-waves)', ['waves-light']);
  Waves.attach('.btn-flat:not(.no-waves)', ['waves-effect']);
  Waves.attach('.chip', ['waves-effect']);
  Waves.attach('.view a .mask', ['waves-light']);
  Waves.attach('.waves-light', ['waves-light']);
  Waves.attach('.navbar-nav a:not(.navbar-brand), .nav-icons li a, .nav-tabs .nav-item:not(.dropdown)', ['waves-light']);
  Waves.attach('.pager li a', ['waves-light']);
  Waves.attach('.pagination .page-item .page-link', ['waves-effect']);
  Waves.init();
  AOS.init()
    });
    
})(window)