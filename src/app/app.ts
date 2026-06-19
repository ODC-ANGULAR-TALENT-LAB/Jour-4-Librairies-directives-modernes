import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { Container } from './components/container/container';
import { Footer } from './components/footer/footer';
import { Menu } from './components/menu/menu';
import { Counter } from './components/counter/counter';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Container, Footer, Menu, Counter],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-static-template');
}
