import { Component, NgZone, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonText, IonInput, IonProgressBar } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
// import { Test } from 'test';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonProgressBar, CommonModule, IonContent, IonButton, IonText, IonInput, FormsModule]
})
export class HomePage implements OnInit, OnDestroy {
  private readonly TAG = 'Respuesta desde el plugin: ';

  mensaje: string = '';
  showMessage: boolean = false;
  progresoActual: number = 0;
  listenerHandle: any;
  isDisabled = false;
  disabledBtn1 = true;
  disabledBtn2 = true;
  disabledBtn3 = true;
  disabledBtn4 = true;
  disabledBtn5 = true;

  constructor(private ngZone: NgZone) { }

  ngOnInit() {
    // this.listenerHandle = Test.addListener('onProgreso', (data) => {
    //   this.ngZone.run(() => {
    //     this.progresoActual = data.porcentaje;
    //     if (this.progresoActual >= 100) {
    //       this.isDisabled = false;
    //     }
    //   });
    //   console.log(`Descarga al: ${this.progresoActual}%`);
    // });
  }

  ngOnDestroy() {
    if (this.listenerHandle) {
      this.listenerHandle.remove();
    }
  }

  clear() {
    this.showMessage = false;
  }

  async pintarMensaje() {
    // const result = await Test.echo({ value: this.mensaje });
    // console.log(this.TAG, result);

    // this.mensaje = result.value;
    // this.showMessage = !this.showMessage;
  }

  async mostrarInfo() {
    // const result = await Test.obtenerInfoDispositivo();
    // console.log(this.TAG, result);

    // this.mensaje = `Modelo: ${result.modelo} - Version: ${result.versionAndroid}`;
    // this.showMessage = !this.showMessage;
  }

  async mostrarMensaje() {
    // await Test.mostrarMensaje({ texto: 'Hola Axity', duracionLarga: true });
  }

  async mostrarMensajeToasty() {
    // await Test.mostrarMensajeToasty({ texto: 'Hola Axity' });
  }

  async arrancar() {
    this.isDisabled = true;
    // await Test.iniciarTareaLarga();
  }

  async alerta() {
    const { estado } = await Test.mostrarDialogoConfirmacion({
      titulo: 'Confirmación',
      mensaje: '¿Estás seguro de eliminar este elemento?',
      botonAceptar: 'Sí',
    });

    console.log(this.TAG, estado);
  }
}
