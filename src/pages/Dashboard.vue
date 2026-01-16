<script setup>
import { computed } from 'vue';
import { useItemsStore } from 'stores/items';

const itemsStore = useItemsStore();

const totalItems = computed(() => itemsStore.totalItems);
const totalPages = computed(() => itemsStore.totalPages);

const recentItems = computed(() => {
  return [...itemsStore.items]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
});

const stats = computed(() => [
  {
    label: 'Всего записей',
    value: totalItems.value,
    color: 'primary',
  },
  {
    label: 'На странице',
    value: itemsStore.pagination.rowsPerPage,
    color: 'secondary',
  },
  {
    label: 'Страниц',
    value: totalPages.value,
    color: 'accent',
  },
]);

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
</script>

<template>
  <q-page class="q-pa-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <h4 class="text-h4 q-my-none">
          <q-icon name="dashboard" class="q-mr-sm" />
          Dashboard
        </h4>
        <p class="text-grey-7 q-mt-sm">Обзор и статистика приложения</p>
      </div>

      <div v-for="stat in stats" :key="stat.label" class="col-12 col-md-4">
        <q-card :class="`bg-${stat.color} text-white`">
          <q-card-section>
            <div class="text-h6">{{ stat.label }}</div>
            <div class="text-h3 q-mt-sm">{{ stat.value }}</div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Быстрые действия</div>
            <div class="row q-col-gutter-md">
              <div class="col-12 col-sm-6 col-md-3">
                <q-btn
                  color="primary"
                  icon="add"
                  label="Создать запись"
                  class="full-width"
                  :to="{ name: 'item-create' }"
                  unelevated
                />
              </div>
              <div class="col-12 col-sm-6 col-md-3">
                <q-btn
                  color="secondary"
                  icon="list"
                  label="Список записей"
                  class="full-width"
                  :to="{ name: 'items' }"
                  outline
                />
              </div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Последние записи</div>
            <q-list v-if="recentItems.length > 0" separator>
              <q-item
                v-for="item in recentItems"
                :key="item.id"
                v-ripple
                clickable
                :to="{ name: 'item-view', params: { id: item.id } }"
              >
                <q-item-section avatar>
                  <q-icon name="description" color="primary" />
                </q-item-section>

                <q-item-section>
                  <q-item-label>{{ item.title }}</q-item-label>
                  <q-item-label caption>
                    {{ formatDate(item.createdAt) }}
                  </q-item-label>
                </q-item-section>

                <q-item-section side>
                  <q-btn flat round dense icon="chevron_right" color="grey-7" />
                </q-item-section>
              </q-item>
            </q-list>
            <div v-else class="text-center q-pa-lg">
              <q-icon name="inbox" size="64px" color="grey-4" />
              <div class="text-grey-6 q-mt-md">Нет записей</div>
              <q-btn
                color="primary"
                label="Создать первую запись"
                :to="{ name: 'item-create' }"
                class="q-mt-md"
                unelevated
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
