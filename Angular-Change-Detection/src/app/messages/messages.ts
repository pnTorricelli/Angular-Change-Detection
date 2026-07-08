import { Component, signal } from '@angular/core';
import { MessagesList } from './messages-list/messages-list';
import { NewMessage } from './new-message/new-message';

@Component({
  selector: 'app-messages',
  imports: [MessagesList, NewMessage],
  templateUrl: './messages.html',
  styleUrl: './messages.css',
})
export class Messages {
  messages = signal<string[]>([]);

  get debugOutput() {
    console.log('[Messages] "debugOutput" binding re-evaluated.');
    return 'Messages Component Debug Output';
  }

  onAddMessage(message: string) {
    this.messages.update((oldMessages) => [...oldMessages, message]);
  }
}
