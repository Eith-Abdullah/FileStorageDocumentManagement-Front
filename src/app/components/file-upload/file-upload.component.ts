// import { Component } from '@angular/core';
// import { HttpEventType } from '@angular/common/http';
// import { CommonModule } from '@angular/common'; 
// import { UploadService } from '../../services/upload.service';

// @Component({
//   selector: 'app-file-upload',
//   standalone: true,
//   imports: [CommonModule],  // For *ngIf & *ngFor
//   templateUrl: './file-upload.component.html',
//   styleUrls: ['./file-upload.component.css']
// })
// export class FileUploadComponent {
//   selectedFile: File | null = null;
//   progress = 0;
//   isUploading = false;
//   message: string = '';

//   constructor(private uploadService: UploadService) {}

//   onFileSelected(event: any) {
//     this.selectedFile = event.target.files[0];
//   }

//   onUpload() {
//     if (!this.selectedFile) return;

//     this.isUploading = true;
//     this.progress = 0;
//     this.message = '';

//     this.uploadService.uploadFile(this.selectedFile).subscribe({
//       next: (event) => {
//         if (event.type === HttpEventType.UploadProgress && event.total) {
//           this.progress = Math.round((event.loaded / event.total) * 100);
//         } else if (event.type === HttpEventType.Response) {
//           this.message = '✅ File uploaded successfully!';
//           this.isUploading = false;
//         }
//       },
//       error: () => {
//         this.message = '❌ Upload failed!';
//         this.isUploading = false;
//       }
//     });
//   }
// }

import { Component } from '@angular/core';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-file-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.css']
})
export class FileUploadComponent {
  selectedFile: File | null = null;
  isUploading = false;
  progress = 0;
  message = '';

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.message = '';
  }

  onUpload() {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.isUploading = true;
    this.progress = 0;

    this.http.post('https://localhost:7092/api/Files/Upload', formData, {
      reportProgress: true,
      observe: 'events'
    }).subscribe({
      next: (event: any) => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.progress = Math.round((100 * event.loaded) / event.total);
        } else if (event.type === HttpEventType.Response) {
          this.message = '✅ File uploaded successfully!';
          this.isUploading = false;
        }
      },
      error: (err) => {
        console.error('Upload error:', err); // 👈 شوف السبب الحقيقي هنا
        this.message = '❌ Upload failed!';
        this.isUploading = false;
      }
    });
  }
}

