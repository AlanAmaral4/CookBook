import { BASE_URL } from "./config.js"

const http = axios.create({ baseURL: BASE_URL })

http.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

function showError(error, defaultMessage) {
    const status = error.response?.status

    if (status === 401) {
        localStorage.removeItem("token")
        alert("Sua sessão expirou. Entre de novo para continuar.")
    } else if (status === 403) {
        alert("Você só pode alterar ou excluir as receitas que você criou.")
    } else if (status === 404) {
        alert("Essa receita não existe mais. A lista foi atualizada.")
    } else {
        alert(defaultMessage)
    }
}

const api = {
    isLoggedIn() {
        return localStorage.getItem("token") !== null
    },

    logout() {
        localStorage.removeItem("token")
    },

    async getRecipes() {
        try {
            const response = await http.get("/recipes")
            return response.data
        } catch (error) {
            alert("Não foi possível carregar as receitas. Confira se a API está no ar.")
            return []
        }
    },

    async getRecipeById(id) {
        try {
            const response = await http.get(`/recipes/${id}`)
            return response.data
        } catch (error) {
            alert("Erro ao carregar receita")
        }
    },

    async createRecipe(recipe) {
        try {
            await http.post("/recipes", recipe)
            return true
        } catch (error) {
            showError(error, "Não foi possível cadastrar a receita.")
            return false
        }
    },

    async updateRecipe(id, recipe) {
        try {
            await http.put(`/recipes/${id}`, recipe)
            return true
        } catch (error) {
            showError(error, "Não foi possível alterar a receita.")
            return false
        }
    },

    async deleteRecipe(id) {
        try {
            await http.delete(`/recipes/${id}`)
            return true
        } catch (error) {
            showError(error, "Não foi possível excluir a receita.")
            return false
        }
    },

    async login(email, password) {
        try {
            const response = await http.post("/login", { email: email, password: password })
            localStorage.setItem("token", response.data.token)
            return true
        } catch (error) {
            if (error.response?.status === 401) {
                alert("E-mail ou senha inválidos. Confira e tente de novo.")
            } else {
                alert("Não foi possível entrar. Confira se a API está no ar.")
            }
            return false
        }
    },

    async searchRecipes(term) {
        try {
            const recipes = await this.getRecipes()
            const upperTerm = term.toUpperCase()
            const filteredRecipes = recipes.filter((recipe) => {
                const title = recipe.title.toUpperCase().includes(upperTerm)
                const type = recipe.type.toUpperCase().includes(upperTerm)
                return title || type
            })
            return filteredRecipes
        } catch (error) {
            alert("Erro ao filtrar receitas")
        }
    },

    async favorite(id) {
        try {
            await http.put(`/recipes/${id}/favorite`)
            return true
        } catch (error) {
            showError(error, "Não foi possível favoritar a receita.")
            return false
        }
    },

    async unfavorite(id) {
        try {
            await http.delete(`/recipes/${id}/favorite`)
            return true
        } catch (error) {
            showError(error, "Não foi possível desfavoritar a receita.")
            return false
        }
    },

    async getFavorites() {
        try {
            const response = await http.get("/recipes/favorites")
            return response.data
        } catch (error) {
            showError(error, "Não foi possível carregar os favoritos.")
            return []
        }
    },

    async rateRecipe(id, rating) {
        try {
            await http.put(`/recipes/${id}/rating`, { rating })
            return true
        } catch (error) {
            if (error.response?.status === 403) {
                alert("Você não pode avaliar a sua própria receita.")
            } else {
                showError(error, "Não foi possível avaliar a receita.")
            }
            return false
        }
    }

}

export default api
