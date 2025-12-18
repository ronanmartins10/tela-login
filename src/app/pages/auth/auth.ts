import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';

interface Usuario{
  name: String;
  email: String;
  password: String;
}

@Component({
  selector: 'app-auth',
  imports: [ FormsModule, ReactiveFormsModule, CommonModule ],
  templateUrl: './auth.html',
  styleUrl: './auth.css',
})
export class Auth implements OnInit{
  form!: FormGroup;
  isLoginMode= true;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ){}

  ngOnInit(): void {
    this.setupForm();
  }

  setupForm(): void{
    this.form = this.fb.group({
      name: [''],
      email: ['', [Validators.required, Validators.email]],
      password:['', [Validators.required, Validators.minLength(6)]]
    })
  }

  toggleMode(): void{
    this.isLoginMode = !this.isLoginMode;
  }

  getUsuarios(): Usuario[]{
    const dados = localStorage.getItem('usuarios');
    return dados? JSON.parse(dados) : [];
  }

  salvarUsuarios(Lista: Usuario[]) : void{
    localStorage.setItem('usuario', JSON.stringify(Lista))
  }

  onSubmit(): void{
    console.log('Form submit enviado');
    if(this.form.invalid)return;
    console.log('Form Invalido', this.form.errors)

    const {name, email, password} = this.form.value;
    const usuarios = this.getUsuarios();
  }
}
