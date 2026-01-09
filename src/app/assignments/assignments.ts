import { Component, OnInit } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { DatePipe } from '@angular/common';
import { Rendu } from '../shared/rendu';
import { NonRendu } from '../shared/non-rendu';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { Assignment } from './assignment.model';
import { AssignmentDetail } from './assignment-detail/assignment-detail';
import { MatList } from '@angular/material/list';
import { MatListItem } from '@angular/material/list';
import { AddAssignment } from './add-assignment/add-assignment';
import { AssignmentsService } from '../shared/assignments.service';

@Component({
  selector: 'app-assignments',
  imports: [
    MatDivider,
    DatePipe,
    Rendu,
    NonRendu,
    MatButtonModule,
    FormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    AssignmentDetail,
    MatList,
    MatListItem,
    AddAssignment
  ],
  templateUrl: './assignments.html',
  styleUrl: './assignments.css',
})
export class Assignments implements OnInit {
  title = 'List of assignments';
  assignmentSelectionne!: Assignment;
  formVisible = false;
  assignments!: Assignment[];

  constructor(private assignmentService: AssignmentsService) { }


  ngOnInit(): void {
    //this.assignments = this.assignmentService.getAssignments();
    this.getAssignments();
  }

  getAssignments() {
    this.assignmentService.getAssignments()
      .subscribe(assignments => this.assignments = assignments);
  }

  onNouvelAssignment(event: Assignment) {
    //this.assignments.push(event);
    this.assignmentService.addAssignment(event)
      .subscribe(message => console.log(message));
    this.formVisible = false;
  }

  onAddAssignmentBtnClick() {
    this.formVisible = true;
  }

  assignmentClique(assignment: Assignment) {
    this.assignmentSelectionne = assignment;
  }
}

