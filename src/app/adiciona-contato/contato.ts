export enum TipoContato {
    AMIGO = "Amigo(a)", TRABALHO = "Trabalho",
    FAMILIA = "Familia", OUTRO = "Outro"
}

export class Contato {
    nome: string
    telefone: string        
    email: string
    niver: Date
    tipo: TipoContato

    constructor(nm: string, tel:string, em:string, niv:Date, tp:TipoContato){
        this.nome = nm
        this.telefone = tel
        this.email = em
        this.niver = niv
        this.tipo = tp
    }
    consultarNome() {
        return this.nome
    }

    alterarNome(novonome: string): void {
        this.nome = novonome
    }

    consultarTel() {
        return this.telefone
    }

    alterarTel(novotel: string): void {
        this.telefone = novotel
    }

    consultarEmail() {
        return this.email
    }

    alterarEmail(novoemail: string): void {
        this.email = novoemail
    }

    consultarNiver() {
        return this.niver
    }

    alterarNiver(novoniver: Date): void {
        this.niver = novoniver
    }

    consultarTipo() {
        return this.tipo
    }

    alterarTipo(novotipo: TipoContato): void {
        this.tipo = novotipo
    }
}