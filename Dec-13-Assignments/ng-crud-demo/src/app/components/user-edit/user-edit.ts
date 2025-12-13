import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms'; 
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [ReactiveFormsModule], 
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.css'
})
export class UserEditComponent implements OnInit {
  form: FormGroup;
  id: number = 0;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: [''],
      email: ['']
    });
  }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.userService.getUserById(this.id).subscribe((data: any) => {
      this.form.patchValue(data);
    });
  }

  updateUser() {
    this.userService.updateUser(this.id, this.form.value).subscribe(() => {
      alert('User updated!');
      this.router.navigate(['/']);
    });
  }
}