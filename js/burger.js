const burgerBtn = document.querySelector('.humburger-menu')
const menu = document.querySelector('.menu')
const menuLinks = document.querySelectorAll('.menu-list__link')

const toggleMenu = () => {
    menu.classList.toggle('menu-active')
    burgerBtn.classList.toggle('humburger-menu-active')
}

burgerBtn.addEventListener('click', () => toggleMenu())

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        menu.classList.remove('menu-active')
        burgerBtn.classList.remove('humburger-menu-active')
    })
})
