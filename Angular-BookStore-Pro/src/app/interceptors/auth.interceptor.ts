import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Clone request and add mock Authorization header
    const authReq = req.clone({
      setHeaders: {
        Authorization: 'Bearer bookstore-pro-dummy-token'
      }
    });
    return next.handle(authReq);
  }
}
