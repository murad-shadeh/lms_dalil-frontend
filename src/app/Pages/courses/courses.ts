import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
}

@Component({
  imports: [CommonModule],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  private route = inject(ActivatedRoute); //  can have the info of the active route now.
  private router = inject(Router); // read the data in the link and the navigation
  private category = this.route.snapshot.queryParamMap.get('category');
  // filterBy function
  filterBy(selectedCategory: string) {
    this.category = selectedCategory;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: selectedCategory },
      queryParamsHandling: 'merge', // preserve the existing query params in the route
    });
  }
  clearFilter() {
    this.category = '';
    this.router.navigate(['/courses']);
  }
  goToCourseDetails(courseId: number) {
    this.router.navigateByUrl(`/courses/${courseId}`); // here I can send the full url
  }
  // get filter courses based on category
  get filteredCourses(): Course[] {
    if (!this.category) {
      return this.courses;
    }
    return this.courses.filter((course) => course.category === this.category);
  }

  courses: Course[] = [
    {
      id: 1,
      name: 'Angular',
      price: 100,
      category: 'FS',
      description: 'Learn Angular from scratch',
    },
    {
      id: 2,
      name: 'React',
      price: 120,
      category: 'FS',
      description: 'Learn React from scratch',
    },
    {
      id: 3,
      name: 'Vue',
      price: 90,
      category: 'Web Development',
      description: 'Learn Vue from scratch',
    },
    {
      id: 4,
      name: 'Node.js',
      price: 80,
      category: 'Backend Development',
      description: 'Learn Node.js from scratch',
    },
    {
      id: 5,
      name: 'Python',
      price: 50,
      category: 'Programming Language',
      description: 'Learn Python from scratch',
    },
    {
      id: 6,
      name: 'QA',
      price: 130,
      category: 'QA',
      description: 'Learn QA from scratch',
    },
  ];
  // getCardClass
  getCardClass(course: Course): string {
    if (course.price > 100) {
      return 'premium';
    } else if (course.price <= 50) {
      return 'discount';
    }
    return '';
  }
}
function clearFilter() {
  throw new Error('Function not implemented.');
}
