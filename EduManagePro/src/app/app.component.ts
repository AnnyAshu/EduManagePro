// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // ✅ router-outlet ke liye
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent { }

