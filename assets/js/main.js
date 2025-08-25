// show menu

const navMenu=document.getElementById('nav-menu');
const navToggle =document.getElementById('nav-toggle');
const navClose=document.getElementById('nav-close');

//show menu
// validate if constant exists

if(navToggle){
    navToggle.addEventListener('click',()=>
    {
    navMenu.classList.add('show-menu');
    })
}
//hide show
//validate if constants exists
if(navClose){
    navClose.addEventListener('click',()=>
    {
        navMenu.classList.remove('show-menu');
    })
}

//remove menu mobile
const navlink=document.querySelectorAll('.nav__link');
function linkAction()
{
    const navMenu=document.getElementById('nav-menu');
    // when we click on each link .we remove the show-menu 
    navMenu.classList.remove('show-menu');
    
}
navlink.forEach((n)=>
{
    n.addEventListener('click',linkAction);
}
)






// active link
const navLink =document.querySelectorAll('.nav__link');
function activeLink()
{
    navLink.forEach((a)=>{
        
        a.classList.remove('active-link');
        this.classList.add('active-link');
    }
)
}
navLink.forEach((a)=>{
    a.addEventListener('click',activeLink);

}
);

// background header
function scrollHeader(){
const header=document.getElementById('header');
//wen the scroll is greater than 50 viewport height,add the scroll-hrader class to header tag
if(this.scrollY>=50){
    header.classList.add('scroll-header');
}
else{
    header.classList.remove('scroll-header')
}
}
window.addEventListener('scroll',scrollHeader);

//style switcher
const styleSwitcherToggle = document.querySelector('.style__switcher-toggler');
const styleswitcher=document.querySelector('.style__switcher');

styleSwitcherToggle.addEventListener('click',()=>

{
    styleswitcher.classList.toggle('open');
})

// hide switcher on scroll

window.addEventListener('scroll',()=>
{
    if(styleswitcher.classList.contains('open'))
    {
        styleswitcher.classList.remove('open');
    }
})

//color style change

const alternativeStyles =document.querySelectorAll('.alternate-style');
function setActiveStyle(color){
    alternativeStyles.forEach((style)=>
    {
        if(color===style.getAttribute('title'))
        {
            style.removeAttribute('disabled');
        }
        else{
            style.setAttribute('disabled',true);
        }
    }
    );
}