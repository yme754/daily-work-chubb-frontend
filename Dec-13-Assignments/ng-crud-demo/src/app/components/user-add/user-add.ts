import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './user-add.html',
  styleUrl: './user-add.css'
})
export class UserAddComponent {
  user = { name: '', email: '' };

  constructor(private userService: UserService, private router: Router) {}

  addUser() {
    this.userService.addUser(this.user).subscribe(() => {
      alert('User added successfully!');
      this.router.navigate(['/']);
    });
  }
}