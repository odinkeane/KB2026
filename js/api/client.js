export default class ClientService {
    static #baseURL = "http://185.72.144.247:9937"

    static async #getData(url) {
        return await fetch(url)
            .then(res => {
                if (!res.ok) {
                    console.error(`[${res.status}]: ${res.statusText}`)
                    throw new Error("invalid data")
                }
                return res.json()
            })
            .catch(err => {
                console.error(err.message)
                return {
                    message: err.message
                }
            })
    }

    static getCatalog(category = "", page = "", limit = "") {
        let url = `${this.#baseURL}/api/pizzas?`
        if (category) url += `category=${category}&`
        if (page) url += `page=${page}&`
        if (limit) url += `limit=${limit}`
        return this.#getData(url)
    }

    static getPizzaById(id) {
        const url = `${this.#baseURL}/api/pizzas/${id}`
        return this.#getData(url)
    }

    static getHistory() {
        const url = `${this.#baseURL}/api/orders/history`
        return this.#getData(url)
    }

    static getCategories() {
        const url = `${this.#baseURL}/api/categories`
        return this.#getData(url)
    }

    static createOrder(order) {
        const url = `${this.#baseURL}/api/orders`
        return fetch(url, {
            method: "post",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(order)
        }).then(res => {
            if (!res.ok) throw new Error("💀 somtehings wrong!");
            return res.json()
        }).catch(err => {
            console.error(err.message)
            return { message: err.message }
        })
    }

}