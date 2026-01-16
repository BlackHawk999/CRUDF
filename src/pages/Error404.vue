<template>
  <div class="fullscreen flex flex-center bg-grey-1">
    <div class="text-center">
      <div class="text-h1 text-primary">404</div>
      <div class="text-h4 q-mt-md">Страница не найдена</div>
      <div class="text-body1 text-grey-7 q-mt-sm">Запрашиваемая страница не существует</div>
      <q-btn
        color="primary"
        label="На главную"
        :to="{ name: 'dashboard' }"
        unelevated
        class="q-mt-lg"
      />
    </div>
  </div>
</template>
