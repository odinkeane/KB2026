import ClientService from '../api/client.js'

export async function generateCategories() {
    const categories = await ClientService.getCategories()
    const fragment = document.createDocumentFragment()
    categories.forEach(category => {
        const button = document.createElement("button")
        button.className = "btn btn-danger bg-gradient m-1"
        button.id = category.id
        button.innerHTML = category.name
        fragment.appendChild(button)
    })
    return fragment
}

export async function generateCards(category) {
    const data = (await ClientService.getCatalog(category)).data
    const fragment = document.createDocumentFragment()
    data.forEach(item => {
        const div = document.createElement("div")
        div.id = item.id
        div.className = "col-md-6 col-lg-4 p-2"
        div.innerHTML = card(item)
        fragment.appendChild(div)
    })
    
    return fragment
}

function card(item) {
    return `
        <div class="card h-100 bg-light bg-gradient border border-5 border-dark shadow-lg">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${item.name}</h5>
                <p class="card-text flex-fill">${item.description}</p>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="fw-bold text-danger">${item.price} ₽</span>
                    <button id="${item.id}" class="btn bg-gradient btn-sm btn-outline-danger">
                        <i class="bi bi-cart-plus"></i> В корзину
                    </button>
                </div>
            </div>
        </div>
    `
}





