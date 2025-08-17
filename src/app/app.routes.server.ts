import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    // לשמור על prerender אפשרי אך קריאות HttpClient יתבצעו רק בדפדפן
    renderMode: RenderMode.Client
  }
];