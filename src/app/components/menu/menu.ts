import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  showMenu = true;

  links: string[] = ['Home', 'Products', 'Blog', 'Contact', 'About'];

  activeLink = 'Home';

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  setActive(link: string) {
    this.activeLink = link;
  }
}
