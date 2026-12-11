import { Component, inject, OnInit, signal } from '@angular/core';
import { CourseService } from '../../Core/Services/course-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private courseService = inject(CourseService);
  courses = this.courseService.getCourses();
  // oninit I can use it to call a timer , angular calls the home component
  ngOnInit(): void {
    setTimeout(() => {
      this.count.set(10);
      console.log(this.count);
      // the value changes but not on view how e can solve this==> we use signal
    }, 3000);
  }
  count = signal(0);
  // count: number = 0;
  increment(): void {
    this.count.update((val) => val + 1);
  }
  reset(): void {
    this.count.set(0);
  }
}
