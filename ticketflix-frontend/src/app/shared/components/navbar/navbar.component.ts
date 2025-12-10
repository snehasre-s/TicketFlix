import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  isAdmin = false;
  currentUser: any = null;
  isMenuCollapsed = true;
  isDropdownOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    console.log('NavbarComponent initialized');
  }

  ngOnInit(): void {

    this.authService.currentUser$.subscribe(user => {
      console.log('Current user updated:', user);
      this.currentUser = user;
      this.isLoggedIn = this.authService.isLoggedIn();
      this.isAdmin = this.authService.isAdmin();
      console.log('isLoggedIn:', this.isLoggedIn);
      console.log('isAdmin:', this.isAdmin);
    });


    this.checkAuthState();
  }

  checkAuthState(): void {
    this.isLoggedIn = this.authService.isLoggedIn();
    this.isAdmin = this.authService.isAdmin();
    this.currentUser = this.authService.getCurrentUser();
    console.log('Auth state checked:', {
      isLoggedIn: this.isLoggedIn,
      isAdmin: this.isAdmin,
      currentUser: this.currentUser
    });
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
    console.log('Dropdown toggled:', this.isDropdownOpen);
  }

  closeDropdown(): void {
    this.isDropdownOpen = false;
  }

  logout(): void {
    console.log('Logout clicked');
    this.closeDropdown();
    this.authService.logout();
    this.isLoggedIn = false;
    this.currentUser = null;
    this.router.navigate(['/auth/login']);
  }

  toggleMenu(): void {
    this.isMenuCollapsed = !this.isMenuCollapsed;
  }


  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-menu')) {
      this.isDropdownOpen = false;
    }
  }
}