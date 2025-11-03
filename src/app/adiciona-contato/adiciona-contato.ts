import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Contato, TipoContato } from './contato';

@Component({
  selector: 'app-adiciona-contato',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adiciona-contato.html',
  styleUrl: './adiciona-contato.css',
})
export class AdicionaContato {
  contatos: Contato[]
  opcoesContato: string[]
  formContato: FormGroup

  constructor(private fb: FormBuilder) {
    this.formContato = this.fb.group({
      nome: ['', [Validators.required,
                  Validators.minLength(3)]],
      telefone: ['', [Validators.required]],
      email: ['',[Validators.required]],
      niver: ['', [Validators.required]],
      tipo: [TipoContato.AMIGO,
            [Validators.required]]
    })

    this.contatos = []
    this.opcoesContato = Object.values(TipoContato)
  }
  adicionar(): void {
    let pessoa = this.formContato.value
    let telefone = this.formContato.value
    let email = this.formContato.value
    let niver = new Date(pessoa.niver)
    let tipo = this.getTipoContato(pessoa.tipo)
    const c = new Contato(pessoa.nome, pessoa.telefone, pessoa.email, niver, tipo)
    this.contatos.push(c)
  }

  limparCampos() {
    this.formContato.reset()
  }

  getTipoContato(str:string): TipoContato {
    if (str === TipoContato.AMIGO) {
      return TipoContato.AMIGO
    } else if (str === TipoContato.TRABALHO) {
      return TipoContato.TRABALHO
    } else if (str === TipoContato.FAMILIA) {
      return TipoContato.FAMILIA
    } else {
      return TipoContato.OUTRO
    }
  }
}
