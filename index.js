function save(data) {

    console.log(data)

    // if (data.id == null || data.id == undefined) {
    //     add()
    // } else {

    // }
}

save()

function add() {
    let form = document.forms.namedItem('form')
    
    let data = {}

    form.addEventListener('submit', (event) => {
        event.preventDefault()

        data = {
            id : '',
            name: form.elements['name'].value,
            email: form.elements['email'].value,
            age: form.elements['age'].value
        }


        save(data)
        
        showOnPage(data)

        saveInLocaleStorage('Youcode', data)
    })
}

add()

function showOnPage(data) {
    let arrTable = document.getElementById('userTableBody')

    arrTable.innerHTML +=  `
                        <tr>
                            <td>
                                <span class="user-name" data-bs-toggle="modal" data-bs-target="#userDetailModal">
                                    ${data.name}
                                </span>
                            </td>
                            <td>${data.email}</td>
                            <td>${data.age}</td>
                            <td>
                                <button class="btn btn-sm btn-danger w-100">Supprimer</button>
                            </td>
                        </tr>`
}


function saveInLocaleStorage(key, value) {
    let oldData = localStorage.getItem(key)

    if (oldData == null || oldData == undefined) {
        localStorage.setItem(key, JSON.stringify(value))
    } else {
        JSON.parse(oldData)

        oldData.push(value)

        localStorage.setItem(key, JSON.stringify(oldData))
    }
}