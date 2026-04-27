export const validarProduto = (req, res, next) => {
    const { idCategoria, nome, valor, caminhoImagem } = req.body;

    if (!idCategoria || isNaN(idCategoria)) {
        return res.status(400).json({ error: "idCategoria inválido" });
    }

    if (!nome || nome.trim().length < 3) {
        return res.status(400).json({ error: "Nome deve ter no mínimo 3 caracteres" });
    }

    if (!valor || valor <= 0) {
        return res.status(400).json({ error: "Valor deve ser maior que zero" });
    }

    if (!caminhoImagem || caminhoImagem.trim().length === 0) {
        return res.status(400).json({ error: "Imagem obrigatória" });
    }

    next(); 
};