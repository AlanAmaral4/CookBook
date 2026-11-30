import ui from "./ui.js";
import api from "./api.js";

const recipeForm = document.querySelector("#recipeForm")
const searchInput = document.querySelector("#searchInput")
const favoritesFilter = document.querySelector("#favoritesFilter")

const cancelButton = document.querySelector("#cancelButton")

const loginForm = document.querySelector("#loginForm")
const loginModal = document.querySelector("#loginModal")
const loginEmailInput = document.querySelector("#loginEmail")

const logoutButton = document.querySelector("#logoutButton")
const recipeModal = document.querySelector("#recipeModal")

ui.updateSession()
ui.renderRecipes()

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault()

    const email = document.querySelector("#loginEmail").value
    const password = document.querySelector("#loginPassword").value

    const loggedIn = await api.login(email, password)

    if (loggedIn) {
        bootstrap.Modal.getInstance(loginModal).hide()
        loginForm.reset()
        await refreshScreen()
    }
})

loginModal.addEventListener("shown.bs.modal", () => {
    loginEmailInput.focus()
})

logoutButton.addEventListener("click", async () => {
    api.logout()
    await refreshScreen()
})

recipeForm.addEventListener("submit", async (event) => {
    event.preventDefault()

    const id = document.querySelector("#recipeId").value
    const title = document.querySelector("#title").value
    const type = document.querySelector("#type").value
    const ingredients = document.querySelector("#ingredients").value
    const instructions = document.querySelector("#instructions").value

    let saved
    if (id) {
        saved = await api.updateRecipe(id, { title, type, ingredients, instructions })
    } else {
        saved = await api.createRecipe({ title, type, ingredients, instructions })
    }

    if (saved) {
        bootstrap.Modal.getInstance(recipeModal).hide()
        clearForm()
    }

    await refreshScreen()
})

searchInput.addEventListener("input", async () => {
    favoritesFilter.checked = false

    const term = searchInput.value
    const filteredRecipes = await api.searchRecipes(term)
    await ui.renderRecipes(filteredRecipes)
})

favoritesFilter.addEventListener("click", async () => {
    searchInput.value = ""

    if (favoritesFilter.checked) {
        const favorites = await api.getFavorites()
        ui.renderRecipes(favorites)
    } else {
        ui.renderRecipes()
    }
})

cancelButton.addEventListener("click", () => {
    clearForm()
})

async function refreshScreen() {
    ui.updateSession()
    searchInput.value = ""
    favoritesFilter.checked = false
    await ui.renderRecipes()
}

function clearForm() {
    recipeForm.reset()
    document.querySelector("#recipeId").value = ""
    document.querySelector("#recipeModalTitle").textContent = "Nova Receita"
}
