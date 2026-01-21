import ClientService from "../api/client.js"
import CasheService from "../api/cashe.js"

export class Cart {
    constructor() {
        this.cart = CasheService.LoadFromStorage("cart") ?? {}
        if ("createdAt" in this.cart) delete this.cart["createdAt"]
    }
    add(item) {
        if (!(item in this.cart)) this.cart[item] = 0
        this.cart[item]++
        CasheService.SaveToStorage("cart", { ...this.cart })
    }
    remove(item) {
        delete this.cart[item]
        CasheService.SaveToStorage("cart", { ...this.cart })
    }
    increment(item) {
        this.cart[item]++
        CasheService.SaveToStorage("cart", { ...this.cart })
    }
    decrement(item) {
        this.cart[item]--
        if (this.cart[item] <= 0) {
            delete this.cart[item]
        }
        CasheService.SaveToStorage("cart", { ...this.cart })
    }
    get() {
        return this.cart
    }
}

export async function generateCart(cart) {
    const fragment = document.createDocumentFragment()
    let items = Object.entries(cart).map(async item => {
        return { item: await ClientService.getPizzaById(item[0]), quanity: item[1] }
    })
    items = await Promise.all(items)
    items.forEach(item => {
        const div = document.createElement("div")
        div.className = "cart-item d-flex justify-content-between align-items-center"
        div.id = item.id
        div.innerHTML = cartItem(item)
        fragment.appendChild(div)
    })
    return fragment
}
function cartItem(item) {
    return `
        <div>
            <h6 class="mb-1">${item.item.name}</h6>
            <p class="mb-0 text-muted">${item.item.price} ₽ × ${item.quanity} </p>
        </div>
        <div id="${item.item.id}" class="d-flex align-items-center gap-2">
            <span class="fw-bold">${item.item.price * item.quanity} ₽</span>
            <div class="btn-group btn-group-sm">
                <button class="btn btn-outline-secondary btn-minus">
                    -
                </button>
                <button  class="btn btn-outline-secondary btn-plus">
                    +
                </button>
            </div>
            <button class="btn btn-outline-danger btn-sm btn-delete">
                <i class="bi bi-trash"></i>
            </button>
        </div>
    `
}


export async function calcSum(cart) {
    let items = Object.entries(cart).map(async item => {
        return { item: await ClientService.getPizzaById(item[0]), quanity: item[1] }
    })
    items = await Promise.all(items)
    return items.reduce((sum, item) => sum + item.item.price * item.quanity, 0)
}

