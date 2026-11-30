import api from "./api.js"

const recipeList = document.querySelector("#recipeList")
const loginButton = document.querySelector("#loginButton")
const logoutButton = document.querySelector("#logoutButton")
const newRecipeButton = document.querySelector("#newRecipeButton")
const favoritesArea = document.querySelector("#favoritesArea")
const favoritesFilter = document.querySelector("#favoritesFilter")
const searchInput = document.querySelector("#searchInput")

const ui = {
    updateSession() {
        const loggedIn = api.isLoggedIn()

        loginButton.classList.toggle("d-none", loggedIn)
        logoutButton.classList.toggle("d-none", !loggedIn)
        newRecipeButton.classList.toggle("d-none", !loggedIn)
        favoritesArea.classList.toggle("d-none", !loggedIn)
    },

    async renderRecipes(filteredRecipes = null) {
        try {
            let recipes

            if (filteredRecipes) {
                recipes = filteredRecipes
            } else {
                recipes = await api.getRecipes()
            }

            if (api.isLoggedIn()) {
                const favorites = await api.getFavorites()
                const favoriteIds = favorites.map((favorite) => favorite.id)

                recipes.forEach((recipe) => {
                    recipe.favorite = favoriteIds.includes(recipe.id)
                })
            }

            this.updateSession()
            recipeList.innerHTML = ""
            recipes.forEach((recipe) => {this.createRecipeCard(recipe)})

        } catch (error) {
            alert(error)
        }
    },

    async refreshView() {
        if (favoritesFilter.checked) {
            await this.renderRecipes(await api.getFavorites())
        } else if (searchInput.value) {
            await this.renderRecipes(await api.searchRecipes(searchInput.value))
        } else {
            await this.renderRecipes()
        }
    },

    async fillForm(id) {
        const recipeId = document.querySelector("#recipeId")
        const title = document.querySelector("#title")
        const type = document.querySelector("#type")
        const ingredients = document.querySelector("#ingredients")
        const instructions = document.querySelector("#instructions")
        const recipeModalTitle = document.querySelector("#recipeModalTitle")
        recipeModalTitle.textContent = "Editar Receita"

        const recipe = await api.getRecipeById(id)

        recipeId.value = recipe.id
        title.value = recipe.title
        type.value = recipe.type
        ingredients.value = recipe.ingredients
        instructions.value = recipe.instructions
    },

    formatRating(recipe) {
        if (recipe.ratingCount === 0) {
            return "Sem avaliações"
        }

        const average = recipe.averageRating.toFixed(1).replace(".", ",")
        const label = recipe.ratingCount === 1 ? "avaliação" : "avaliações"
        return `★ ${average} (${recipe.ratingCount} ${label})`
    },

    fillRateArea(recipe) {
        const rateArea = document.querySelector("#rateArea")
        rateArea.innerHTML = ""
        rateArea.classList.toggle("d-none", !api.isLoggedIn())

        const label = document.createElement("span")
        label.classList.add("text-muted", "me-1")
        label.textContent = "Sua nota:"
        rateArea.appendChild(label)

        const starIcons = []

        for (let value = 1; value <= 5; value++) {
            const starButton = document.createElement("button")
            starButton.type = "button"
            starButton.classList.add("btn", "border-0", "p-0", "fs-4", "text-warning")
            starButton.setAttribute("title", `Dar nota ${value}`)

            const starIcon = document.createElement("i")
            starIcon.classList.add("bi", "bi-star")
            starIcons.push(starIcon)
            starButton.appendChild(starIcon)

            starButton.addEventListener("mouseenter", () => {
                starIcons.forEach((icon, index) => {
                    icon.classList.toggle("bi-star-fill", index < value)
                    icon.classList.toggle("bi-star", index >= value)
                })
            })

            starButton.addEventListener("click", async () => {
                const rated = await api.rateRecipe(recipe.id, value)

                if (rated) {
                    const updatedRecipe = await api.getRecipeById(recipe.id)
                    this.fillViewModal(updatedRecipe)
                    await this.refreshView()
                }
            })

            rateArea.appendChild(starButton)
        }

        rateArea.onmouseleave = () => {
            starIcons.forEach((icon) => {
                icon.classList.remove("bi-star-fill")
                icon.classList.add("bi-star")
            })
        }
    },

    fillViewModal(recipe) {
        const title = document.querySelector("#viewTitle")
        title.textContent = recipe.title

        const type = document.querySelector("#viewType")
        type.textContent = recipe.type

        const rating = document.querySelector("#viewRating")
        rating.textContent = this.formatRating(recipe)

        this.fillRateArea(recipe)

        const ingredients = document.querySelector("#viewIngredients")
        ingredients.innerHTML = ""

        const ingredientList = recipe.ingredients.split(",")
        ingredientList.forEach((ingredient) => {
            const li = document.createElement("li")
            li.classList.add("list-group-item")
            li.textContent = ingredient.trim()
            ingredients.appendChild(li)
        })

        const instructions = document.querySelector("#viewInstructions")
        instructions.textContent = recipe.instructions


    },

    createRecipeCard(recipe) {
        const li = document.createElement("li")
        li.classList.add("col-md-4", "col-sm-6")

        const divCard = document.createElement("div")
        divCard.classList.add("card", "h-100", "border-0", "shadow-sm", "rounded-4")

        const divCardBody = document.createElement("div")
        divCardBody.classList.add("card-body", "d-flex", "flex-column")

        const divFlex = document.createElement("div")
        divFlex.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2")

        const spanBadge = document.createElement("span")
        spanBadge.classList.add("badge", "bg-warning", "text-dark", "rounded-pill")
        spanBadge.textContent = recipe.type


        const heartButton = document.createElement("button")
        heartButton.classList.add("btn", "border-0", "p-0")

        const heartIcon = document.createElement("i")

        if (recipe.favorite) {
            heartIcon.classList.add("bi", "bi-heart-fill", "text-danger", "fs-5")
        } else {
            heartIcon.classList.add("bi", "bi-heart", "text-danger", "fs-5")
        }

        heartButton.appendChild(heartIcon)

        heartButton.addEventListener("click", async () => {
            if (recipe.favorite) {
                await api.unfavorite(recipe.id)
            } else {
                await api.favorite(recipe.id)
            }

            await ui.refreshView()
        })


        divFlex.appendChild(spanBadge)

        if (api.isLoggedIn()) {
            divFlex.appendChild(heartButton)
        }


        const title = document.createElement("h5")
        title.classList.add("card-title", "fw-bold", "text-dark")
        title.classList.add("mb-1")
        title.textContent = recipe.title

        const rating = document.createElement("p")
        rating.classList.add("small", "text-muted", "mb-3")
        rating.textContent = this.formatRating(recipe)


        const buttonsDiv = document.createElement("div")
        buttonsDiv.classList.add("mt-auto", "d-flex", "gap-2")

        const viewButton = document.createElement("button")
        viewButton.classList.add("btn", "btn-dark", "flex-grow-1", "btn-sm")
        viewButton.setAttribute("data-bs-toggle", "modal")
        viewButton.setAttribute("data-bs-target", "#viewModal")
        viewButton.textContent = "Ver Receita"

        viewButton.addEventListener("click", () => {
            this.fillViewModal(recipe)
        })


        const editButton = document.createElement("button")
        editButton.classList.add("btn", "btn-outline-secondary", "rounded-circle", "btn-sm")
        editButton.setAttribute("title", "Editar")
        editButton.setAttribute("data-bs-toggle", "modal")
        editButton.setAttribute("data-bs-target", "#recipeModal")
        const pencilIcon = document.createElement("i")
        pencilIcon.classList.add("bi", "bi-pencil-fill")
        editButton.appendChild(pencilIcon)

        editButton.addEventListener("click", () => {

            ui.fillForm(recipe.id)

        })

        const deleteButton = document.createElement("button")
        deleteButton.classList.add("btn", "btn-outline-danger", "rounded-circle", "btn-sm")
        deleteButton.setAttribute("title", "Excluir")
        const trashIcon = document.createElement("i")
        trashIcon.classList.add("bi", "bi-trash-fill")
        deleteButton.appendChild(trashIcon)

        deleteButton.addEventListener("click", async () => {
            const confirmed = confirm(`Tem certeza que quer excluir a receita: ${recipe.title}?`)

            if (confirmed) {
                await api.deleteRecipe(recipe.id)
                await ui.refreshView()
            }

        })

        buttonsDiv.appendChild(viewButton)

        if (api.isLoggedIn()) {
            buttonsDiv.appendChild(editButton)
            buttonsDiv.appendChild(deleteButton)
        }


        divCardBody.appendChild(divFlex)
        divCardBody.appendChild(title)
        divCardBody.appendChild(rating)
        divCardBody.appendChild(buttonsDiv)

        divCard.appendChild(divCardBody)
        li.appendChild(divCard)

        recipeList.appendChild(li)
    }

}

export default ui
