import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpResponse,
} from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { delay, mergeMap } from 'rxjs/operators';

@Injectable()
export class FakeBackendInterceptor implements HttpInterceptor {
  private tasks: any[] = [
    {
      id: 1,
      taskName: 'Design Login Page',
      assignee: 'admin',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2025-08-15',
      description: '',
    },
    {
      id: 2,
      taskName: 'API Integration',
      assignee: 'member',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2025-08-20',
      description: '',
    },
    {
      id: 3,
      taskName: 'CRUD',
      assignee: 'manager',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2025-08-20',
      description: '',
    },
  ];

  private users = [
    { email: 'admin@gmail.com', password: '123', role: 'admin' },
    { email: 'manager@gmail.com', password: '123', role: 'manager' },
    { email: 'member@gmail.com', password: '123', role: 'member' },
  ];

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const { url, method, body } = request;

    return of(null).pipe(
      delay(500),
      mergeMap(() => {
        if (url.endsWith('/api/login') && method === 'POST') {
          const { email, password } = body;
          const user = this.users.find(
            (u) => u.email === email && u.password === password
          );
          if (user) {
            return of(
              new HttpResponse({
                status: 200,
                body: {
                  token: 'fake-jwt-token',
                  role: user.role,
                  email: user.email,
                },
              })
            );
          } else {
            return throwError(() => ({
              status: 401,
              error: { message: 'Invalid credentials' },
            }));
          }
        }

        if (url.endsWith('/api/tasks') && method === 'GET') {
          return of(new HttpResponse({ status: 200, body: this.tasks }));
        }

        const getTaskMatch = url.match(/\/api\/tasks\/(\d+)$/);
        if (getTaskMatch && method === 'GET') {
          const id = parseInt(getTaskMatch[1], 10);
          const task = this.tasks.find((p) => p.id === id);
          return of(new HttpResponse({ status: 200, body: task }));
        }

        if (url.endsWith('/api/tasks') && method === 'POST') {
          const newTask = { ...body, id: this.tasks.length + 1 };
          this.tasks.push(newTask);
          return of(new HttpResponse({ status: 201, body: newTask }));
        }

        const updateTaskMatch = url.match(/\/api\/tasks\/(\d+)$/);
        if (updateTaskMatch && method === 'PUT') {
          const id = parseInt(updateTaskMatch[1], 10);
          const index = this.tasks.findIndex((p) => p.id === id);
          if (index !== -1) {
            this.tasks[index] = { ...body, id };
            return of(
              new HttpResponse({ status: 200, body: this.tasks[index] })
            );
          }
        }

        const deleteTaskMatch = url.match(/\/api\/tasks\/(\d+)$/);
        if (deleteTaskMatch && method === 'DELETE') {
          const id = parseInt(deleteTaskMatch[1], 10);
          this.tasks = this.tasks.filter((p) => p.id !== id);
          return of(new HttpResponse({ status: 200 , body: this.tasks }));
        }

        return next.handle(request);
      })
    );
  }
}
