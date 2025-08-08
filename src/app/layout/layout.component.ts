import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(
    private router: Router,
  ) { }
isSidebarCollapsed = false;
  ngOnInit(): void {
  }
  toggleSidebar() {
  this.isSidebarCollapsed = !this.isSidebarCollapsed;
}
onLogout() {
  localStorage.clear();
  this.router.navigate(['/auth/login']);
}
}
