import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../../../../auth.service';
import { clearDropdownCache } from 'src/app/shared/Dropdown/dropdown-cache';
import moment from 'moment';

@Component({
  selector: 'app-basic-login',
  templateUrl: './basic-login.component.html',
  styleUrls: ['./basic-login.component.scss']
})
export class BasicLoginComponent implements OnInit {

  isInvalidUsername: boolean = false;
  isInvalidPassword: boolean = false;
  username: string;
  password: string;
  passType: string = 'password';
  rememberMe: boolean = false;                 // NEW: remember the user name on this computer (never the password)
  private readonly REMEMBER_KEY = 'pms_remember_user';

  resetPassword: boolean = false;
  forgetPassword: boolean = true;
  constructor(private router: Router, private _authService: AuthService) { }

  ngOnInit() {
    document.querySelector('body').setAttribute('themebg-pattern', 'theme1');
    // NEW: pre-fill the remembered user name
    try {
      const saved = localStorage.getItem(this.REMEMBER_KEY);
      if (saved) { this.username = saved; this.rememberMe = true; }
    } catch { }
  }

  login() {
    let obj = {
      "username": this.username,
      "password": this.password
    }

    this._authService.login(obj).subscribe(data => {
      // NEW: remember me (user name only). Done first so it never depends on the redirect below.
      try {
        if (this.rememberMe && this.username) { localStorage.setItem(this.REMEMBER_KEY, this.username); }
        else { localStorage.removeItem(this.REMEMBER_KEY); }
      } catch { }
      clearDropdownCache();
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      this._authService.notifyAuthChanged();
      if (data.user) {
        this.router.navigate(['/dashboard']);
      }
    }, err => {
      Swal.fire({
        title: '',
        text: "Please Check Your Username And Password",
        icon: 'error',
        confirmButtonColor: '#229954',
        confirmButtonText: 'OK'
      })
    })
  }
 
  showHidePassword() {
    if (this.passType == 'password') {
      this.passType = 'text';
    }
    else {
      this.passType = 'password';
    }
  }
}
