import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-counter',
  imports: [NgClass],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  count = 0;

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }
}
