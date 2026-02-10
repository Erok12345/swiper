const backgrounds = [
  "linear-gradient(105.54deg, #F4A764 -2.93%, #FFDEC2 72.14%)",  
  "linear-gradient(105.54deg, #ADB0B0 -2.93%, #E1E1E1 72.14%)",  
  "linear-gradient(105.54deg, #30A357 -2.93%, #75E39A 72.14%)",  
  "linear-gradient(105.54deg, #F24F4F -2.93%, #FFA895 72.14%)"   
];

const swiper = new Swiper('.swiper', {
  loop: true,

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },

  on: {
    slideChange: function () {
      document.body.style.background = backgrounds[this.realIndex];
    }
  }
});

document.body.style.background = backgrounds[0];