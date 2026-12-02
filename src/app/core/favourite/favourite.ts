import { Component, input } from '@angular/core';
import { Conference } from '../../models/conference';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-favourite',
  imports: [DatePipe],
  templateUrl: './favourite.html',
  styleUrl: './favourite.css',
})
export class Favourite {
  favConf=input.required<Conference>()
}
