$(document).ready(function () {

 
  $("nav a").on("click", function (e) {
    e.preventDefault();
    
    const target = $(this).attr("href");
    $("html, body").animate(
      { scrollTop: $(target).offset().top - 50 },
      600
    );
  });
 
$(window).on("scroll", function () {
  $(".card, section").each(function () {
    const pos = $(this).offset().top;
    const winTop = $(window).scrollTop() + 600;

    if (pos < winTop) {
      $(this).animate({ opacity: 1 }, 800);
    }
  });
});


$(".card").hover(
  function () {
    $(this).css("box-shadow", "0 0 20px rgba(144, 220, 237, 0.3)");
  },
  function () {
    $(this).css("box-shadow", "none");
  }
);


 
  $(".navbar-nav .nav-link").hover(
    function () {
      $(this).addClass("nav-hover-grey");
    },
    function () {
      $(this).removeClass("nav-hover-grey");
    }
  );






$("#project .card-title").last().before("<span class='badge bg-warning text-dark mb-2'>NEW!</span>");

$("#Contact ul").append(`
  <li class="mb-3">
    <i class="bi bi-whatsapp me-2 fs-4 text-primary-emphasis"></i>
    WhatsApp: <a href="https://wa.me/251955333560" target="_blank">+251 955333560</a>
  </li>
`);


$(".card").dblclick(function () {
  $(this).fadeOut(1),(function(){
    $(this).remove();});
});


$(".item").hover(
  function() { $(this).css("color","lightgrey"); },
  function() { $(this).css("color",""); }
);



});
