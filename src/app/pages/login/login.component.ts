import {Component, inject} from '@angular/core';
import { Router } from '@angular/router';
import {AuthService} from '../../service/auth.service';
import {FormsModule} from '@angular/forms';
import {NzInputDirective} from 'ng-zorro-antd/input';
import {NzButtonComponent} from 'ng-zorro-antd/button';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [
    FormsModule,
    NzInputDirective,
    NzButtonComponent
  ],
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  errorMessage: string = '';
  authService = inject(AuthService);

  constructor(private router: Router) {}

  login() {
    if (this.authService.login(this.username, this.password)) {
      this.router.navigate(['/todos']);
    } else {
      this.errorMessage = 'Invalid username or password.';
    }
  }

  register() {
    this.router.navigate(['/register']);
  }
}
