import { Component, ElementRef, ViewChild } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent {
  users: User[] = [];
  selectedUser: User | null = null;
  loading = true;
  error = '';

  constructor(private userService: UserService) {}

  @ViewChild('detailAnchor') detailAnchor?: ElementRef<HTMLElement>;

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement des utilisateurs.';
        this.loading = false;
      },
    });
  }

  onSelect(user: User): void {
    this.selectedUser = user;
    setTimeout(() =>
      this.detailAnchor?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      }),
    );
  }
}
