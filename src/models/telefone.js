export class Telefone {
    #id;
    #numero;

    constructor(pNumero, pId) {
        this.Numero = pNumero;
        this.Id = pId;
    }

    set Numero(value) {
        this.#validarTelefone(value);
        this.#numero = value;
    }

    set Id(value) {
        this.#id = value;
    }

    #validarTelefone(value) {
        if (!value || value.length < 10) {
            throw new Error("Telefone inválido");
        }
    }

    static criar(dados) {
        return new Telefone(dados.numero, null);
    }

    get id() { return this.#id; }
    get numero() { return this.#numero; }
}