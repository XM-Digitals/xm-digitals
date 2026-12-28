import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
        import('./pages/home/landing/home/home.component').then(c => c.HomeComponent)
      },
      {
        path: 'services',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: '/'
          },
          {
            path: ':slug',
            loadComponent: () =>
            import('./pages/services/landing/services/services.component').then(c => c.ServicesComponent),
          },
          {
            path: ':slug/:detailSlug',
            loadComponent: () =>
            import('./pages/services/landing/detail-services/detail-services.component').then(c => c.DetailServicesComponent),
          }
        ]
      },
      {
    path: 'insight',
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./pages/insight/landing/insight/insight.component').then(c => c.InsightComponent),
      },
      // {
      //   path: 'category/:category',
      //   loadComponent: () =>
      //     import('./pages/insight/landing/insight/insight.component').then(c => c.InsightComponent),
      // },
      {
        path: ':slug',
        loadComponent: () =>
          import('./pages/insight/landing/detail-insight/detail-insight.component').then(c => c.DetailInsightComponent),
      },
    ],
  },
      {
        path: 'about-us',
        loadComponent: () =>
          import('./pages/about-us/landing/about-us/about-us.component').then(c => c.AboutUsComponent),
      },
      {
        path: 'project',
        children: [
          {
            path: '',
            pathMatch: 'full',
            redirectTo: '/about-us',
          },
          {
            path: ':slug',
            loadComponent: () =>
              import('./pages/about-us/landing/detail-project/detail-project.component').then(c => c.DetailProjectComponent),
          },
        ]
      },
      {
        path: 'contact-us',
        loadComponent: () =>
        import('./pages/contact-us/landing/contact-us/contact-us.component').then(c => c.ContactUsComponent),
      },
      {
        path: 'sitemap',
        loadComponent: () =>
        import('./pages/sitemap/landing/sitemap/sitemap.component').then(c => c.SitemapComponent),
      },
      {
        path: 'error-404',
        loadComponent: () =>
        import('./pages/error/landing/error-404/error-404.component').then(c => c.Error404Component),
      },
    ]
  },
  {
    path: 'use-cases',
    pathMatch: 'full',
    redirectTo: '/insight'
  },
  {
    path: 'use-cases/:slug',
    redirectTo: ({ params }) => `/insight/${params['slug']}`
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/error/landing/error-404/error-404.component').then(c => c.Error404Component)
  }
];
