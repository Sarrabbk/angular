import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-card',
  imports: [CommonModule,DatePipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  confCard=input.required<Conference>();
  addFav=output<Conference>();
  addlike=output<number>();
}
