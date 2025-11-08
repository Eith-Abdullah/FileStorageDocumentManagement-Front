// import { Component } from '@angular/core';
// import { FileUploadComponent } from './components/file-upload/file-upload.component';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [FileUploadComponent],
//   template: `<h1>File Management System</h1>
//              <app-file-upload></app-file-upload>`
// })
// export class AppComponent {}


import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class AppComponent {}

