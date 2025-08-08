export interface Task {
  id: number;
  taskName: string;
  assignee: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'New'|'Pending' | 'In Progress' | 'Completed';
  dueDate: string;
  description:string;
}
