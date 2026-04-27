import db from "../config/Database.js";

export default class ClienteRepository {


    async listar() {
        const [rows] = await db.query("SELECT * FROM clientes");
        return rows;
    }

    async buscarPorId(id) {
        const [rows] = await db.query(
            "SELECT * FROM clientes WHERE id = ?", 
            [id]
        );
        return rows[0];
    }


    async inserir(cliente) {
        const { nome, cpf, cep, data_Cad } = cliente;

        const [result] = await db.query(
            "INSERT INTO clientes (nome, cpf, cep, dataCad) VALUES (?, ?, ?, ?)",
            [nome, cpf, cep, data_Cad]
        );

        return { id: result.insertId };
    }

    async atualizar(id, cliente) {
    const { nome, cpf, cep, dataCad } = cliente;

    const [result] = await db.query(
        `UPDATE clientes 
         SET nome = ?, cpf = ?, cep = ?, dataCad = ?
         WHERE id = ?`,
        [nome, cpf, cep, dataCad, id]
    );

    return result;
}


    async deletar(id) {
        const [result] = await db.query(
            "DELETE FROM clientes WHERE id = ?", 
            [id]
        );
        return result;
    }


    async adicionarEndereco(cliente_id, endereco) {
        const { rua, bairro, cidade, estado } = endereco;

        const [result] = await db.query(
            `INSERT INTO enderecos (cliente_id, rua, bairro, cidade, estado)
             VALUES (?, ?, ?, ?, ?)`,
            [cliente_id, rua, bairro, cidade, estado]
        );

        return { id: result.insertId };
    }

    async listarEnderecos(cliente_id) {
        const [rows] = await db.query(
            "SELECT * FROM enderecos WHERE cliente_id = ?",
            [cliente_id]
        );
        return rows;
    }


    async adicionarTelefone(cliente_id, telefone) {
        const [result] = await db.query(
            "INSERT INTO telefones (cliente_id, telefone) VALUES (?, ?)",
            [cliente_id, telefone]
        );

        return { id: result.insertId };
    }

    async listarTelefones(cliente_id) {
        const [rows] = await db.query(
            "SELECT * FROM telefones WHERE cliente_id = ?",
            [cliente_id]
        );
        return rows;
    }


    async buscarCompleto(id) {
        const cliente = await this.buscarPorId(id);
        const enderecos = await this.listarEnderecos(id);
        const telefones = await this.listarTelefones(id);

        return {
            ...cliente,
            enderecos,
            telefones
        };
    }
}