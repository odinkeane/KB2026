import { generateCategories, generateCards } from './ui/catalog.js'
import { Cart, generateCart, calcSum } from './ui/cart.js'
import ClientService from './api/client.js'

const categories = document.querySelector("#categories")
const cartItems = document.querySelector("#cartItems")
const subtotal = document.querySelector("#subtotal")
const delivery = document.querySelector("#delivery")
const total = document.querySelector("#total")
const cards = document.querySelector("#cards")
const cart = new Cart()

repaintCart()
categories.appendChild(await generateCategories())


const buttons = categories.querySelectorAll("button")
buttonHandler(buttons[0].id)
buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttonHandler(button)
    })
})


async function buttonHandler(button) {
    cards.innerHTML = ""
    cards.appendChild(await generateCards(button.id))
    const cartButtons = cards.querySelectorAll("button")
    cartButtons.forEach(cartButton => {
        cartButton.addEventListener("click", async () => {
            cart.add(cartButton.id)
            repaintCart()
        })
    })
}

async function repaintCart() {
    cartItems.innerHTML = ""
    const items = await generateCart(cart.get())
    cartItems.appendChild(items)
    cartItemButtonHandler()
    if (cartItems.innerHTML.length == 0) {
        cartItems.innerHTML = `<p class="text-muted text-center">Корзина пуста</p>`
    }
    const sum = await calcSum(cart.get())
    subtotal.innerHTML = `${sum} ₽`
    const deliveryPrice = sum >= 1000 ? 0 : 150
    delivery.innerHTML = `${deliveryPrice} ₽`
    total.innerHTML = `${sum + deliveryPrice} ₽`
}

function cartItemButtonHandler() {
    const plusBtns = cartItems.querySelectorAll(".btn-plus")
    plusBtns.forEach(plusBtn => {
        plusBtn.addEventListener("click", () => {
            const id = plusBtn.parentNode.parentNode.id
            plusItem(id)
        })
    })
    const minusBtns = cartItems.querySelectorAll('.btn-minus')
    minusBtns.forEach(minusBtn => {
        minusBtn.addEventListener("click", () => {
            const id = minusBtn.parentNode.parentNode.id
            minusItem(id)
        })
    })
    const deleteBtns = cartItems.querySelectorAll('.btn-delete')
    deleteBtns.forEach(deleteBtn => {
        deleteBtn.addEventListener('click', () => {
            const id = deleteBtn.parentNode.id
            deleteItem(id)
        })
    })
}

function plusItem(id) {
    cart.increment(id)
    repaintCart()
}

function minusItem(id) {
    cart.decrement(id)
    repaintCart()
}

function deleteItem(id) {
    cart.remove(id)
    repaintCart()
}




const orderBtn = document.querySelector("#orderBtn")
const name = document.querySelector("#name")
const phone = document.querySelector("#phone")
const address = document.querySelector("#address")
const payment = document.querySelector("#payment")
const comment = document.querySelector("#comment")

orderBtn.addEventListener("click", (event) => {
    event.preventDefault()
    const order = {
        name: name.value,
        phone: phone.value,
        address: address.value,
        payment: payment.value,
        comment: comment.value,
        cart: cart.get()
    }
    console.log(order);
    ClientService.createOrder(order)
})

