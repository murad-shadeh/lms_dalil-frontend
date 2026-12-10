import { CommonModule, isPlatformBrowser, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal, effect, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StatusPipe } from '../../Shared/Pipes/status-pipe';
import { TruncatePipe } from '../../Shared/Pipes/truncate-pipe';

// importing iplatformbrowser and platform id to recognize local storage
interface Course {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  startDate: Date;
  discount?: number;
  isActive?: boolean;
}

@Component({
  imports: [CommonModule, UpperCasePipe, StatusPipe, TruncatePipe],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses implements OnInit {
  // lecture 6 lab..
  private platformId = inject(PLATFORM_ID);
  cart = signal<Course[]>(this.loadCart());
  constructor() {
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('cart', JSON.stringify(this.cart()));
      }
    });
  }

  cartCount = computed(() => this.cart().length);
  cartTotal = computed(() => this.cart().reduce((total, course) => total + course.price, 0)); // reduceing to one value returned

  private route = inject(ActivatedRoute); //  can have the info of the active route now.
  private router = inject(Router); // read the data in the link and the navigation
  private category = signal(this.route.snapshot.queryParamMap.get('category'));
  totalRevenue: number = 3.56789;
  // filterBy function
  filterBy(selectedCategory: string) {
    this.category.set(selectedCategory);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { category: selectedCategory },
      queryParamsHandling: 'merge', // preserve the existing query params in the route
    });
  }
  clearFilter() {
    this.category.set('');
    this.router.navigate(['/courses']);
  }
  // add to cart
  addToCart(course: Course): void {
    this.cart.update((currentCart) => [...currentCart, course]);
  }
  // load cart
  loadCart(): Course[] {
    if (isPlatformBrowser(this.platformId)) {
      const savedCart = localStorage.getItem('cart');
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  }
  // bonus from me
  deleteCart(): void {
    this.cart.set([]);
  }
  goToCourseDetails(courseId: number) {
    this.router.navigateByUrl(`/courses/${courseId}`); // here I can send the full url
  }
  // get filter courses based on category
  filteredCourses = computed(() => {
    console.log('filtering courses...');
    if (!this.category) {
      return this.courses();
    }
    return this.courses().filter((course) => course.category === this.category());
  });

  ngOnInit(): void {
    setTimeout(() => {
      this.addCourse();
    }, 3000);
  }

  courses = signal<Course[]>([
    {
      id: 1,
      name: 'Angular',
      price: 100,
      category: 'FS',
      description: 'Learn Angular from scratch', // 26 chars
      startDate: new Date('2026-01-01'),
      discount: 0.25,
      isActive: true,
    },
    {
      id: 2,
      name: 'React',
      price: 120,
      category: 'FS',
      description: 'Learn React and modern hooks from scratch', // 41 chars
      startDate: new Date('2026-02-01'),
      discount: 0.3,
      isActive: true,
    },
    {
      id: 3,
      name: 'Vue',
      price: 90,
      category: 'Web Development',
      description: 'Learn Vue.js from scratch and build reactive single-page web applications', // 73 chars
      startDate: new Date('2026-03-01'),
      discount: 0.35,
      isActive: true,
    },
    {
      id: 4,
      name: 'Node.js',
      price: 80,
      category: 'Backend Development',
      description: 'Build scalable REST APIs and backend services with Node.js and Express', // 70 chars
      startDate: new Date('2026-04-01'),
      discount: 0.25,
      isActive: true,
    },
    {
      id: 5,
      name: 'Python',
      price: 50,
      category: 'Programming Language',
      description: 'Master Python fundamentals and data structures', // 46 chars
      startDate: new Date('2026-05-01'),
      discount: 0.2,
      isActive: true,
    },
    {
      id: 6,
      name: 'QA',
      price: 130,
      category: 'QA',
      description: 'Learn QA from scratch', // 21 chars
      startDate: new Date('2026-06-01'),
      discount: 0.25,
      isActive: false,
    },
  ]);
  coursesCount = computed(() => this.courses().length); // computer returns a signal
  addCourse(): void {
    this.courses.update((val) => [
      ...val,
      {
        id: 7,
        name: 'SQL',
        price: 110,
        category: 'FS',
        description: 'Learn SQL from scratch', // 21 chars
        startDate: new Date('2026-06-07'),
        discount: 0.25,
        isActive: false,
      },
    ]);
  }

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
