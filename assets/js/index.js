const team = document.querySelectorAll('.team-member');
team.forEach((member)=>{
    member.addEventListener('click',()=>{
        document.querySelector('.team-member.active').classList.remove('active')
        member.classList.add('active')
    })
})
const tl = gsap.timeline()
tl.to('.loader div',{
    scaleY:0,
    delay:0.3,
    duration:2,
    stagger:0.1,
    ease:"power1.inOut"
})
tl.from(".logo",{
    y:-10,
    opacity:0,
    duration:0.7
})
tl.from('.nav-item,.menu-btn',{
    opacity:0,
    y:-10,
    duration:0.5,
    stagger:0.1
})
tl.from('.slider',{
    opacity:0,
    y:-10
})
tl.fromTo('.team-member',{
    y:100,
    opacity:0,
},{
    y:0,
    opacity:1,
    duration:0.7,
    stagger:0.1

})
let index = 0;
setInterval(()=>{
    const images = document.querySelectorAll('.slider img');
    let nextIndex = (index + 1) % images.length;
    images[index].classList.remove('active');    
    images[nextIndex].classList.add('active')
    index = (index+1) % images.length;
},5000)

const menuButton = document.querySelector('.menu-btn');
const nav = document.querySelector('header nav');
menuButton.addEventListener('click',()=>{
  nav.classList.add('active')
  console.log('click')
})
const closeButton = document.querySelector('.close-btn')
closeButton.addEventListener('click',()=>nav.classList.remove('active'))