import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // <--- 1. Import ChangeDetectorRef
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule], 
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit {
  users: any[] = [];

  constructor(
    private userService: UserService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (data: any) => {
        console.log('Data Arrived:', data);
        this.users = data;        
        this.cd.detectChanges(); 
      },
      error: (err) => {
        console.error('Error:', err);
      }
    });
  }

  deleteUser(id: number) {
    if(confirm('Delete this user?')) {
      this.userService.deleteUser(id).subscribe(() => {
        this.users = this.users.filter(u => u.id !== id);
        this.cd.detectChanges();
      });
    }
  }
}