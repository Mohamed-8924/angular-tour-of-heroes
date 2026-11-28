import { Component } from '@angular/core';
import { MessageService } from '../message';

@Component({
  selector: 'app-messages',
  standalone: false,
  styleUrl: './messages.css',
  templateUrl: './messages.html',
})
export class Messages {
  constructor(public messageService: MessageService) {}
}
