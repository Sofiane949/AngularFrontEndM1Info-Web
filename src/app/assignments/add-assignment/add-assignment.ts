import { Component, Output } from '@angular/core';
import { MatInput } from '@angular/material/input';
import { MatFormField } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Assignment } from '../assignment.model';
import { FormsModule } from '@angular/forms';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-add-assignment',
  imports: [
    MatInput,
    MatFormField,
    MatDatepickerModule,
    MatNativeDateModule,
    FormsModule
  ],
  templateUrl: './add-assignment.html',
  styleUrl: './add-assignment.css',
})
export class AddAssignment {
  @Output() nouvelAssignment = new EventEmitter<Assignment>();

  dateDeRendu: Date = new Date();
  nomDevoir: string = "";

  onSubmit() {
    const newAssignment = new Assignment();
    newAssignment.nom = this.nomDevoir;
    newAssignment.dateDeRendu = this.dateDeRendu;
    newAssignment.rendu = false;

    this.nouvelAssignment.emit(newAssignment);
  }

}
