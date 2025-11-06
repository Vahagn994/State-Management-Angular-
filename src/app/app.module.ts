import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {BrowserModule} from '@angular/platform-browser';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NgxsModule} from '@ngxs/store';
import {TodoState} from './store/todo.state';
import {NzTableModule} from 'ng-zorro-antd/table';
import {NzInputModule} from 'ng-zorro-antd/input';
import {NzButtonModule} from 'ng-zorro-antd/button';
import {NzCheckboxModule} from 'ng-zorro-antd/checkbox';
import {NzPaginationModule} from 'ng-zorro-antd/pagination';
import {AuthService} from './service/auth.service';
import {AppRoutingModule} from './app.routes';
import {TodoComponent} from './pages/todo/todo.component';
import {RouterOutlet} from '@angular/router';

@NgModule({
  imports: [
    BrowserModule,
    CommonModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgxsModule.forRoot([TodoState]),
    NzTableModule,
    NzInputModule,
    NzButtonModule,
    NzCheckboxModule,
    NzPaginationModule,
    TodoComponent,
    RouterOutlet
  ],
  providers: [AuthService],
})
export class AppModule {
}
