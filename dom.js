
// let t_btn = document.querySelector("#theme-btn");

// let body = document.querySelector("#body");

// let h1 = document.querySelectorAll(".heading");

// let p = document.querySelectorAll(".paragraph");

// let get_in_touch_btn = document.querySelectorAll("#get-in-touch-btn");


// // page load ===============

// let savedtheme = localStorage.getItem("theme");

// if (savedtheme === "bg-gray-900") {

//     body.classList.toggle("bg-gray-900", true);

//     h1.forEach(function(item) {
//         item.classList.toggle("text-slate-400", true);
//     });

//     p.forEach(function(item) {
//         item.classList.toggle("text-white", true);
//     });

//     get_in_touch_btn.forEach(function(item) {
//         item.classList.toggle("text-white", true);
//     });

// }


// // click button ==================

// t_btn.addEventListener("click", function() {

//     body.classList.toggle("bg-gray-900");

//     h1.forEach(function(item) {
//         item.classList.toggle("text-slate-400");
//     });

//     p.forEach(function(item) {
//         item.classList.toggle("text-white");
//     });

//     get_in_touch_btn.forEach(function(item) {
//         item.classList.toggle("text-white");
//     });


//     if (body.classList.contains("bg-gray-900")) {

//         localStorage.setItem("theme", "bg-gray-900");

//         localStorage.setItem("get_in_touch_btn", "text-white");

//     }

//     else {

//         localStorage.setItem("theme", "bg-white");

//         localStorage.setItem("get_in_touch_btn", "text-black");

//     }

// });
