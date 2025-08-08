import { Component, OnInit, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialog,
} from '@angular/material/dialog';
import { TaskDialogComponent } from '../task-dialog/task-dialog.component';
import { AuthService } from 'src/app/core/auth.service';
import { TaskService } from 'src/app/util/service/task.service';
import { Task } from 'src/app/util/models/task.model';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-task-details',
  templateUrl: './task-details.component.html',
  styleUrls: ['./task-details.component.scss'],
})
export class TaskDetailsComponent implements OnInit {
  currentRole: any;
  tasks: Task[] = [];
  dataSource = new MatTableDataSource<Task>();
  constructor(
    private dialog: MatDialog,
    private auth: AuthService,
    private taskService: TaskService
  ) {}

  displayedColumns: string[] = [
    'taskName',
    'assignee',
    'priority',
    'status',
    'dueDate',
    'actions',
    // 'description'
  ];

  ngOnInit(): void {
    this.currentRole = this.auth.getRole();
    this.getAllTasks();
  }
  getAllTasks(): void {
    this.taskService.getAll().subscribe({
      next: (data) => {
        this.tasks = data;
        console.log('Tasks loaded:', this.tasks);
        this.dataSource.data = this.tasks;
      },
      error: (err) => {
        console.error('Error loading tasks:', err);
      },
    });
  }
  onEdit(element: any) {
    const dialogRef = this.dialog.open(TaskDialogComponent, {
      width: '700px',
      data: element,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getAllTasks();
      }
    });
  }
  onCreate() {
    const dialogRef = this.dialog.open(TaskDialogComponent, {
      width: '700px',
      data: '',
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.getAllTasks();
      }
    });
  }
}
