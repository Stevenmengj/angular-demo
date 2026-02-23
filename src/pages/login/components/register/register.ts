import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
  MatDialogRef
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormGroup, Validators, FormArray, FormBuilder, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideNativeDateAdapter } from '@angular/material/core';
@Component({
  selector: 'app-register',
  imports: [
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatButtonModule,
    MatIconModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true
})
export class Register {
  private formBuilder = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<Register>);

  registerForm = this.formBuilder.group({
    // 基础信息
    username: ['', [Validators.required, Validators.minLength(5)]],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.minLength(5)]],
    birth: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required],
    addresses: this.formBuilder.array([this.createAddressGroup()])
  }, { validators: this.passwordMatchValidator });

  // 密码匹配验证器
  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  // 创建单个地址 FormGroup
  private createAddressGroup(): FormGroup {
    return this.formBuilder.group({
      firstName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]],
      lastName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(50)
      ]],
      country: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],
      state: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],
      city: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],
      street: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(200)
      ]],
      zip: ['', [
        Validators.required,
        Validators.pattern(/^[0-9a-zA-Z\s-]{3,10}$/)
      ]]
    });
  }

  // 获取地址 FormArray
  get addresses(): FormArray {
    return this.registerForm.get('addresses') as FormArray;
  }

  // 添加新地址模块
  addAddress() {
    this.addresses.push(this.createAddressGroup());
  }

  // 删除地址模块（保留至少一个）
  removeAddress(index: number) {
    if (this.addresses.length > 1) {
      this.addresses.removeAt(index);
    }
  }

  // 调试用：检查表单状态
  checkFormStatus() {
    console.log('Form valid:', this.registerForm.valid);
    console.log('Form errors:', this.registerForm.errors);
    console.log('Form value:', this.registerForm.value);
    
    // 检查每个字段
    Object.keys(this.registerForm.controls).forEach(key => {
      const control = this.registerForm.get(key);
      console.log(`${key} - valid:`, control?.valid, 'errors:', control?.errors);
    });
    
    // 检查地址
    this.addresses.controls.forEach((addr, i) => {
      console.log(`Address ${i} - valid:`, addr.valid, 'errors:', addr.errors);
    });
  }

  onRegisterSubmit() :void {
    if (this.registerForm.invalid) {
      this.checkFormStatus();
      return;
    }
    this.dialogRef.close()
  }
}
