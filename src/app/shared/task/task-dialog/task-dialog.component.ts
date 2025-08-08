import { Component, Inject, OnInit } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/auth.service';
import { TaskService } from 'src/app/util/service/task.service';
@Component({
  selector: 'app-task-dialog',
  templateUrl: './task-dialog.component.html',
  styleUrls: ['./task-dialog.component.scss'],
})
export class TaskDialogComponent implements OnInit {
  taskForm!: FormGroup;
  currentRole: any;
  editFlag = false;
  deleteFlag = false;
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private taskService: TaskService,
    private dialogRef: MatDialogRef<TaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialog: MatDialog
  ) {
    this.taskForm = this.fb.group({
      id: [''],
      taskName: ['', Validators.required],
      assignee: [''],
      status: ['New'],
      dueDate: [new Date()],
      priority: ['Low'],
      description: [''],
    });
  }
  ngOnInit(): void {
    this.currentRole = this.auth.getRole();
    if (this.data) {
      this.taskForm.patchValue({
        id: this.data.id,
        taskName: this.data.taskName,
        assignee: this.data.assignee,
        status: this.data.status,
        dueDate: new Date(this.data.dueDate),
        priority: this.data.priority,
        description: this.data.description || '',
      });
    }
  }

  onCreate(): void {
    if (this.taskForm.valid) {
      const rawDate = this.taskForm.value.dueDate;

      let formattedDate = '';
      if (rawDate instanceof Date && !isNaN(rawDate.getTime())) {
        formattedDate = rawDate.toISOString().split('T')[0];
      } else {
        const parsed = new Date(rawDate);
        if (!isNaN(parsed.getTime())) {
          formattedDate = parsed.toISOString().split('T')[0];
        } else {
          console.error('Invalid due date:', rawDate);
          return;
        }
      }

      const taskData = {
        ...this.taskForm.value,
        dueDate: formattedDate,
      };

      this.taskService.create(taskData).subscribe({
        next: (res) => {
          console.log('Task created successfully:', res);
          this.dialogRef.close(res);
        },
        error: (err) => {
          console.error('Error creating task:', err);
        },
      });
    }
  }
  onUpdate() {
    if (this.taskForm.valid) {
      const rawDate = this.taskForm.value.dueDate;

      let formattedDate = '';
      if (rawDate instanceof Date && !isNaN(rawDate.getTime())) {
        formattedDate = rawDate.toISOString().split('T')[0];
      } else {
        const parsed = new Date(rawDate);
        if (!isNaN(parsed.getTime())) {
          formattedDate = parsed.toISOString().split('T')[0];
        } else {
          console.error('Invalid due date:', rawDate);
          return;
        }
      }

      const taskData = {
        ...this.taskForm.value,
        dueDate: formattedDate,
      };

      this.taskService.update(taskData?.id, taskData).subscribe({
        next: (res) => {
          console.log('Task Update successfully:', res);
          this.dialogRef.close(res);
        },
        error: (err) => {
          console.error('Error Update task:', err);
        },
      });
    }
  }

  onEdit() {
    this.editFlag = true;
  }

  onDelete() {
    this.deleteFlag = true;
  }

  onClose() {
    this.dialogRef.close();
  }
  onConfirm(): void {
    this.taskService.delete(this.taskForm.value?.id).subscribe({
      next: (res) => {
        console.log('Task Delete successfully:', res);
        this.dialogRef.close(res);
      },
      error: (err) => {
        console.error('Error Delete task:', err);
      },
    });
  }
}
