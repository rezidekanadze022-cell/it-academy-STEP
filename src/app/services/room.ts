import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private baseUrl = 'https://your-api.com/rooms'; // შეცვალე შენი API-თ

  constructor(private http: HttpClient) {}

  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl).pipe(
      tap(() => console.log('Rooms loaded')),
      map(rooms =>
        rooms.map(room => ({
          ...room,
          fullName: `${room.type} — ${room.beds} beds`
        }))
      ),
      catchError(err => {
        console.error('Error loading rooms:', err);
        return of([]);
      })
    );
  }
}
