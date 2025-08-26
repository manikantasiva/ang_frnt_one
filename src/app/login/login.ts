import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-login',
  imports: [FormsModule, MatButtonModule, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  username = "";
  password = "";

  constructor(private router: Router) { }

  login() {
    if (this.username != "" && this.password != "") {
      if (this.username == "admin" && this.password == "admin") {
        console.log("entered correct creds now need to navigate dashboard !!!");

        this.router.navigate(['/app/dashboard']);
      } else {
        alert("invalid credentials");
      }
    } else {
      alert("enter username and password");

    }

  }

}
