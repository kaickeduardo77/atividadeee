export class Endereco {
    #id;
    #cep;
    #logradouro;
    #bairro;
    #cidade;
    #uf;

    constructor(pCep, pLogradouro, pBairro, pCidade, pUf, pId) {
        this.Cep = pCep;
        this.Logradouro = pLogradouro;
        this.Bairro = pBairro;
        this.Cidade = pCidade;
        this.Uf = pUf;
        this.Id = pId;
    }

    set Cep(value) {
        this.#validarCep(value);
        this.#cep = value;
    }

    set Logradouro(value) {
        this.#logradouro = value;
    }

    set Bairro(value) {
        this.#bairro = value;
    }

    set Cidade(value) {
        this.#cidade = value;
    }

    set Uf(value) {
        this.#uf = value;
    }

    set Id(value) {
        this.#id = value;
    }

    #validarCep(value) {
        if (!value || value.length !== 8) {
            throw new Error("CEP inválido");
        }
    }

    static criar(dados) {
        return new Endereco(
            dados.cep,
            dados.logradouro,
            dados.bairro,
            dados.cidade,
            dados.uf,
            null
        );
    }

    get id() { return this.#id; }
    get cep() { return this.#cep; }
    get logradouro() { return this.#logradouro; }
    get bairro() { return this.#bairro; }
    get cidade() { return this.#cidade; }
    get uf() { return this.#uf; }
}