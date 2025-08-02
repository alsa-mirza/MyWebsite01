function navAnimation() {
    const navbar = document.querySelector("nav");

    navbar.addEventListener("mouseenter", () => {
        gsap.timeline()
            .set(".nav-elem h5", { display: "block" })
            .to(".bottom", {
                height: "21vh",
                duration: 0.4
            })
            .to(".nav-elem h5 span", {
                y: 0,
                opacity: 1,
                duration: 0.3,
                stagger: 0.09
            }, "-=0.2");
    });


    navbar.addEventListener("mouseleave", () => {
        gsap.timeline()
            .to(".nav-elem h5 span", {
                y: 20,
                opacity: 0,
                duration: 0.25,
                stagger: 0.05
            })
            .to(".bottom", {
                height: 0,
                duration: 0.3
            }, ">")
            .set(".nav-elem h5", { display: "none" });
    });
}
navAnimation();


function page3Animation(){
    var relems = document.querySelectorAll(".right-elem");

relems.forEach(function (elem) {
    elem.addEventListener("mouseenter", function () {
       gsap.to(elem.childNodes[3],{
        opacity:1,
        scale:1
       })
    })
    elem.addEventListener("mouseleave", function () {
       gsap.to(elem.childNodes[3],{
        opacity:0,
        scale:0
       })
    })
elem.addEventListener("mousemove",function(dets){
gsap.to(elem.childNodes[3],{
    x:dets.x - elem.getBoundingClientRect().x-50,
    y:dets.y - elem.getBoundingClientRect().y - 190
})
})
})
}
page3Animation();


function page6VideoAnimation(){
    var sections = document.querySelectorAll(".sec-right");
sections.forEach(function(elem){
elem.addEventListener("mouseenter",function(){
    elem.childNodes[3].style.opacity=1;
    elem.childNodes[3].play()
})
elem.addEventListener("mouseleave",function(){
    elem.childNodes[3].style.opacity=0;
    elem.childNodes[3].load()
})
})
}
page6VideoAnimation();


function page8Animation(){
    var heading = document.querySelector(".bottom-8");

heading.addEventListener("mouseenter", function() {
    gsap.to(".bottom8-parts h4", {
        x: 80,
        duration: 1,
        ease: "power2.out",
        stagger: {
            amount: -0.4
        }
    });
});

heading.addEventListener("mouseleave", function() {
    gsap.to(".bottom8-parts h4", {
        x: 0,
        duration: 1,
        ease: "power2.inOut",
        stagger: {
            amount: 0.4
        }
    });
});

}
page8Animation();

function loader(){
var tl = gsap.timeline();

tl.from("nav", {
  opacity: 0,
  duration: 0.5
});

tl.from(".page1", {
  opacity: 0,
  duration: 0.3,
  delay: 0.2
});
tl.from(".page1", {
  transform: "scaleX(0.7) scaleY(0.2)",
  duration: 2,
  ease: "expo.out"
});
tl.from(".page1 h1, .page1 p, .page1 div", {
  opacity: 0,
  duration: 0.5,
  stagger: 0.2
});
}
loader();


