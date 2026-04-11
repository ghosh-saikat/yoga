var swiper = new Swiper(".mySwiper", {
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

// module.exports = {
//   theme: {
//     extend: {
//       fontFamily: {
//         // Creates the "font-poppins" class
//         poppins: ["Poppins", "sans-serif"],
//       },
//     },
//   },
// };

//              Hamburger       //
// const menu = document.querySelector(".menu");
// const navbar_collapse = document.querySelector(".navbar-collapse");
// // console.log(menu, navbar_collapse);

// let collapsed = true;

// menu = addEventListener("click", () => {
//   console.log(menu.classList);
//   if (collapsed) {
//     menu.classList.add("show");
//     navbar_collapse.style.right = "0";
//     collapsed = false;
//   } else {
//     menu.classList.remove("show");
//     navbar_collapse.style.right = "-100%";
//     collapsed = true;
//   }
// });

///jquery-hamburger
// $("document").ready(() => {
//   $(".navbar-toggler").click(() => {
//     $(".navbar-toggler ").toggleClass("activeshow");
//   });
// });

// function onToggleMenu(e) {
//   // console.log(e.name);
//   const navbarCollapse = document.querySelector(".navbar-collapse");
//   navbarCollapse.classList.toggle("top-[9%");
//   e.name = e.name === "menu" ? "close" : "menu";
// }

let hamburger = document.getElementById("hamburger");
let mobile_menu = document.getElementById("mobile_menu");

hamburger.addEventListener("click", function () {
  mobile_menu.classList.toggle("hidden");
});

// $("document").ready(() => {
//   $("#mobile_menu").click(() => {
//     $("#mobile_menu").toggleClass("hidden");
//   });
// });
