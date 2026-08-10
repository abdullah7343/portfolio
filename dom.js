let t_btn = document.querySelector("#theme-btn");

let body = document.querySelector("#body");

let h1=document.querySelectorAll(".heading")

let p=document.querySelectorAll(".paragraph")

// page load===============

let savedtheme=localStorage.getItem("theme");

if( savedtheme === "bg-gray-900"){
    document.body.classList.add("bg-gray-900")
    h1.forEach(function(item){
        item.classList.add("text-slate-400")
    });
    p.forEach(function(item){
        item.classList.add("text-white");
    });
}

// click button==================

t_btn.addEventListener("click", function(){

    document.body.classList.toggle("bg-gray-900");
    h1.forEach(function(item){
        item.classList.toggle("text-slate-400");
    });
    
    p.forEach(function(item){
        item.classList.toggle("text-white");
    });

    if(document.body.classList.contains("bg-gray-900")){
        localStorage.setItem("theme","bg-gray-900")
    }
    else{
        localStorage.setItem("theme","bg-white-600")
    }

});
