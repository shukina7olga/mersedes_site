// //если нету бекенда, то поможет сервис https://jsonplaceholder.typicode.com/
// //https://jsonplaceholder.typicode.com/

// const form = document.querySelector('.form-test-drive')

// form.addEventListener('submit', (e) => {
//     e.preventDefault()

//     let data = {}

//     //первый способ сбора данных из инпутов
//     // for(let elem of form.elements) {
//     //     if(elem.name) {
//     //         console.dir(elem.value)
//     //     }
//     // }

//     //второй способ более удобный с деструктуризацией
//     for(let {name, value} of form.elements) {
//         if(name) {
//             data[name] = value
//         }
//     }

//     // работа с методом get для получения данных
//     // fetch('https://jsonplaceholder.typicode.com/photos')
//     //     .then(response => {
//     //         if(response.status === 200 || response.status === 201) {
//     //             return response.json()
//     //         } else {
//     //             throw new Error(response.status) // throw узнать про это
//     //         }
//     //     })
//     //     .then(data => {
//     //         console.log(data)
//     //     })
//     //     .catch(error => {
//     //         alert(`Произошла ошибка, статус ${error.message}`)
//     //     })

//     // отправка post запроса для отправки данных
//     fetch('https://jsonplaceholder.typicode.com/posts', {
//         method: 'POST',
//         body: JSON.stringify(data)
//     })
//     .then(response => {
//         if(response.status === 200 || response.status === 201) {
//             return response.json()
//         } else {
//             throw new Error(response.status) // throw узнать про это
//         }
//     })
//     .then(data => {
//         alert(`Данные отправлены успешно`)
//         form.reset() // для очистки полей формы
//     })
//     .catch(error => {
//         alert(`Произошла ошибка, статус ${error.message}`)
//     })
// })







// с запретом отправки формы если поля пустые или с пробелами

const form = document.querySelector('.form-test-drive')

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let data = {}

    for(let {name, value} of form.elements) {
        if(name) {

            if(!value.trim()) {
                alert(`Поле ${name} не может быть пустым`)
                return
            }

            data[name] = value
        }
    }

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(data)
    })
    .then(response => {
        if(response.status === 200 || response.status === 201) {
            return response.json()
        } else {
            throw new Error(response.status) 
        }
    })
    .then(data => {
        alert(`Данные отправлены успешно`)
        form.reset() 
    })
    .catch(error => {
        alert(`Произошла ошибка, статус ${error.message}`)
    })
})