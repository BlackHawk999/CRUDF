<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useItemsStore } from 'stores/items';

const route = useRoute();
const router = useRouter();
const itemsStore = useItemsStore();

const showDeleteDialog = ref(false);

const itemId = computed(() => route.params.id);

const item = computed(() => itemsStore.getItemById(itemId.value));

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

const formatDate = (timestamp) => dateFormatter.format(new Date(timestamp));

const goBack = () => router.back();

const confirmDelete = () => {
  showDeleteDialog.value = true;
};

const handleDelete = async () => {
  if (!item.value) return;

  await itemsStore.deleteItem(item.value.id);
  router.push({ name: 'items' });
};
</script>

<template>
  <q-page class="q-pa-md">
    <div v-if="item" class="row q-col-gutter-md">
      <div class="col-12">
        <div class="row items-center">
          <div class="col">
            <q-btn
              flat
              round
              dense
              icon="arrow_back"
              color="primary"
              class="q-mr-sm"
              @click="goBack"
            />
            <span class="text-h4">Просмотр записи</span>
          </div>

          <div class="col-auto">
            <q-btn
              color="secondary"
              icon="edit"
              label="Редактировать"
              :to="{ name: 'item-edit', params: { id: item.id } }"
              unelevated
              class="q-mr-sm"
            />
            <q-btn color="negative" icon="delete" label="Удалить" outline @click="confirmDelete" />
          </div>
        </div>
      </div>

      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Информация о записи</div>

            <div class="q-mb-md">
              <div class="text-caption text-grey-7 q-mb-xs">Название</div>
              <div class="text-h6">{{ item.title }}</div>
            </div>

            <q-separator class="q-my-md" />

            <div class="q-mb-md">
              <div class="text-caption text-grey-7 q-mb-xs">Описание</div>
              <div class="text-body1">
                {{ item.description || 'Нет описания' }}
              </div>
            </div>

            <q-separator class="q-my-md" />

            <div class="q-mb-md">
              <div class="text-caption text-grey-7 q-mb-xs">Дата создания</div>
              <div class="text-body1">
                {{ formatDate(item.createdAt) }}
              </div>
            </div>

            <q-separator class="q-my-md" />

            <div>
              <div class="text-caption text-grey-7 q-mb-xs">ID</div>
              <div class="text-body2 text-grey-6">{{ item.id }}</div>
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-4">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Действия</div>
            <div class="column q-gutter-sm">
              <q-btn
                color="primary"
                icon="edit"
                label="Редактировать"
                :to="{ name: 'item-edit', params: { id: item.id } }"
                unelevated
                class="full-width"
              />
              <q-btn
                color="secondary"
                icon="list"
                label="К списку"
                :to="{ name: 'items' }"
                outline
                class="full-width"
              />
              <q-btn
                color="negative"
                icon="delete"
                label="Удалить"
                outline
                class="full-width"
                @click="confirmDelete"
              />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div v-else class="flex flex-center column" style="min-height: 400px">
      <q-icon name="error_outline" size="64px" color="negative" />
      <div class="text-h6 q-mt-md">Запись не найдена</div>
      <q-btn
        color="primary"
        label="Вернуться к списку"
        :to="{ name: 'items' }"
        class="q-mt-md"
        unelevated
      />
    </div>

    <q-dialog v-model="showDeleteDialog">
      <q-card>
        <q-card-section class="row items-center q-pb-none">
          <q-icon name="warning" color="negative" size="2em" class="q-mr-sm" />
          <span class="text-h6">Подтверждение удаления</span>
        </q-card-section>

        <q-card-section>
          Вы уверены, что хотите удалить запись
          <strong>"{{ item?.title }}"</strong>?
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" color="primary" />
          <q-btn v-close-popup flat label="Удалить" color="negative" @click="handleDelete" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>
