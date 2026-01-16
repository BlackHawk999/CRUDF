const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('pages/Dashboard.vue'),
      },
      {
        path: 'items',
        name: 'items',
        component: () => import('pages/ItemsList.vue'),
      },
      {
        path: 'items/create',
        name: 'item-create',
        component: () => import('pages/ItemCreate.vue'),
      },
      {
        path: 'items/:id',
        name: 'item-view',
        component: () => import('pages/ItemView.vue'),
      },
      {
        path: 'items/:id/edit',
        name: 'item-edit',
        component: () => import('pages/ItemEdit.vue'),
      },
    ],
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/Error404.vue'),
  },
];

export default routes;
