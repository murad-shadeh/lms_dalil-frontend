import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [CommonModule, RouterOutlet, RouterLink],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails {
  private route = inject(ActivatedRoute); //  can have the info of the active route now.
  courseId = this.route.snapshot.paramMap.get('id'); //  get the id from the route parameters
}
