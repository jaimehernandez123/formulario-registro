import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false
})
export class RegistroPage implements OnInit {
  registroForm: FormGroup;
  submitted = false;

  constructor(private formBuilder: FormBuilder) {
    this.registroForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      fecha: ['', Validators.required]
    });
  }

  ngOnInit() {}

  get f() {
    return this.registroForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    if (this.registroForm.valid) {
      console.log('Datos:', this.registroForm.value);
      alert('¡Registro exitoso!');
      this.registroForm.reset();
      this.submitted = false;
    }
  }
}
