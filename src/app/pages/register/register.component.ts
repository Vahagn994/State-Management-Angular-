import {Component, inject} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {AuthService} from '../../service/auth.service';
import {FormsModule} from '@angular/forms';
import {NzInputDirective} from "ng-zorro-antd/input";
import {NzButtonComponent} from 'ng-zorro-antd/button';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [
    FormsModule,
    RouterLink,
    NzInputDirective,
    NzButtonComponent
  ],
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  authService = inject(AuthService);

  constructor(private router: Router) {}

  register() {
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.authService.register(this.username, this.password);
    this.router.navigate(['/login']);
  }
}
