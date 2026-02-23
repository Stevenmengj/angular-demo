import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { commonFooter } from '../../components/footer/footer';
import { SlideTool } from '../../components/slide-tool/slide-tool';
import { topNav } from '../home/components/topNav/top-nav';
import { Register } from './components/register/register';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';
import { MatTabChangeEvent, MatTabsModule } from '@angular/material/tabs';
import { MatDialog } from '@angular/material/dialog';
import { LoginService } from '../../service/login/login';
import { userInfo } from '../../models/userInfo';

@Component({
  selector: 'app-login',
  imports: [
    commonFooter, 
    SlideTool,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatCardModule,
    MatTabsModule,
    topNav
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class Login {
  readonly dialog = inject(MatDialog);
  private loginService = inject(LoginService);

  openDialog(): void {
    this.dialog.open(Register, {
      width: '650px',
      maxWidth: '95vw',
      enterAnimationDuration: 0,
      exitAnimationDuration: 0
    });
  }

  loginForm = new FormGroup({
    username: new FormControl('', [
      Validators.required,
      Validators.minLength(5)
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern('[a-zA-Z1-9]*')
    ])
  })

  onLoginSubmit():void {
    if (this.loginForm.invalid) return;
    
    const { username, password } = this.loginForm.value;
    if (!username || !password) return;
    
    this.loginService.authLogin({ username, password }).subscribe({
        next: (data: userInfo|null) => {
            console.warn(data);
        }
    });
  }

  selectedTabIndex = 0;

  onSelectedTabChange(event: MatTabChangeEvent): void {
    // 如果点击 REGISTER (index 1)，阻止切换并打开弹窗
    if (event.index === 1) {
      // 打开注册弹窗
      this.openRegisterModal();
      this.selectedTabIndex = 0;
    }
  }

  openRegisterModal(): void {
    this.openDialog()
  }
}
