import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { importProvidersFrom } from '@angular/core';
import { NgxsModule } from '@ngxs/store';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import {AppComponent} from './app/app.component';
import {TodoState} from './app/store/todo.state';
import {AuthService} from './app/service/auth.service';
import {routes} from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      NgxsModule.forRoot([TodoState]),
      NzTableModule,
      NzInputModule,
      NzButtonModule,
      NzCheckboxModule,
      NzPaginationModule
    ),
    provideRouter(routes),
    AuthService
  ]
}).catch(err => console.error(err));
