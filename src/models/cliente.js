export class Cliente {
    #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(pNome, pCpf, pId) {
        this.Nome = pNome;
        this.Cpf = pCpf;
        this.Id = pId;
        this.#dataCad = new Date();

    
    }


     get id()
     { return this.#id; }

    get nome() 
    { return this.#nome; }

    get cpf() 
    { return this.#cpf; }

    get dataCad() 
    { return this.#dataCad; }


    set Nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    set Cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }

    set Id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3) {
            throw new Error("Nome inválido");
        }
    }

    #validarCpf(value) {
        if (!value || value.length !== 11) {
            throw new Error("CPF inválido");
        }
    }

    #validarId(value) {
        if (value !== null && (isNaN(value) || value <= 0)) {
            throw new Error("ID inválido");
        }
    }

    static criar(dados) {
        return new Cliente(dados.nome, dados.cpf, null);
    }

    static editar(dados, id) {
        return new Cliente(dados.nome, dados.cpf, id);
    }

  
}