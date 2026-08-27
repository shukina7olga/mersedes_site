const lists = document.querySelectorAll('.feature-sub')
const btns = document.querySelectorAll('.feature__link')

btns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('feature__link_active')

        // lists.forEach((list) => {
        //     list.classList.add('hidden')    
        // })

        lists[index].classList.toggle('hidden')
    })
})