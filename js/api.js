import { URL_BASE } from "./config.js"

const http = axios.create({ baseURL: URL_BASE })

http.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

function paraReceita(recipe) {
    return {
        id: recipe.id,
        titulo: recipe.title,
        tipo: recipe.type,
        ingredientes: recipe.ingredients,
        preparo: recipe.instructions
    }
}

function paraRecipe(receita) {
    return {
        title: receita.titulo,
        type: receita.tipo,
        ingredients: receita.ingredientes,
        instructions: receita.preparo
    }
}

const api = {
    async buscarReceitas() {
        try {
            const resposta = await http.get("/recipes")
            return resposta.data.map(paraReceita)
        } catch (error) {
            alert("Erro ao carregar a lista de receitas")
        }
    },

    async buscarReceitaPorId(id) {
        try {
            const resposta = await http.get(`/recipes/${id}`)
            return paraReceita(resposta.data)
        } catch (error) {
            alert("Erro ao carregar receita")
        }
    },

    async cadastrarReceita(receita) {
        try {
            await http.post("/recipes", paraRecipe(receita))
        } catch (error) {
            alert("Erro ao cadastrar receita")
        }
    },

    async alterarReceita(receita) {
        try {
            await http.put(`/recipes/${receita.id}`, paraRecipe(receita))
        } catch (error) {
            alert("Erro ao alterar receita")
        }
    },

    async deletarReceita(id) {
        try {
            await http.delete(`/recipes/${id}`)
        } catch (error) {
            alert("Erro ao deletar receita")
        }
    },

    async login(email, senha) {
        try {
            const resposta = await http.post("/login", { email: email, password: senha })
            localStorage.setItem("token", resposta.data.token)
            return true
        } catch (error) {
            alert("E-mail ou senha inválidos. Confira e tente de novo.")
            return false
        }
    },

    async filtrarPorTermo(termo) {
        try {
            const receitas = await this.buscarReceitas()
            const termoMaiuscolo = termo.toUpperCase()
            const receitasFiltradas = receitas.filter((receita) => {
                const titulo = receita.titulo.toUpperCase().includes(termoMaiuscolo)
                const tipo = receita.tipo.toUpperCase().includes(termoMaiuscolo)
                return titulo || tipo
            })
            return receitasFiltradas
        } catch (error) {
            alert("Erro ao filtrar receitas")
        }
    },

    async favoritar(id, favorito) {
        try {
            await http.patch(`/recipes/${id}`, { favorito })
        } catch (error) {
            alert("Erro ao favoritar receita")
        }
    },

    async buscarFavoritos() {
        try {
            const receitas = await this.buscarReceitas()
            const receitasFiltradas = receitas.filter((receita) => {
                return receita.favorito === true
            })
            return receitasFiltradas
        } catch (error) {
            alert("Erro ao buscar favoritos")
        }
    }

}

export default api
