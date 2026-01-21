export default class CasheService {

    static #TTL = 1000 * 3600 // Час
    // 1000 - милисекунды
    static SaveToStorage(key, object) {
        object.createdAt = new Date()
        localStorage.setItem(key, JSON.stringify(object))
    }

    static LoadFromStorage(key) {
        const object = JSON.parse(localStorage.getItem(key))
        if (object) {
            if (new Date() - new Date(object.createdAt) > this.#TTL) {
                localStorage.removeItem(key)
                return {}
            }
        }
        return object
    }

}