import { Component } from '@angular/core';
import { NgFor, AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';
import { RoomService } from '../services/room';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [NgFor, AsyncPipe],
  templateUrl: './rooms.html',
  styleUrls: ['./rooms.scss']
})
export class RoomsComponent {

  rooms$!: Observable<any[]>;

  constructor(private roomService: RoomService) {
    this.rooms$ = this.roomService.getRooms();
  }
}
