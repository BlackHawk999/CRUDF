<script setup>
import { computed, ref } from 'vue';
import { useItemsStore } from 'stores/items';

const itemsStore = useItemsStore();

const searchQuery = computed({
  get: () => itemsStore.searchQuery,
  set: (val) => {
    itemsStore.setSearchQuery(val || '');
  },
});

const showDeleteDialog = ref(false);
const itemToDelete = ref(null);

const loading = computed(() => itemsStore.loading);
const paginatedItems = computed(() => itemsStore.paginatedItems);
const totalItems = computed(() => itemsStore.totalItems);

const columns = [
  {
    name: 'title',
    required: true,
    label: 'Название',
    align: 'left',
    field: 'title',
    sortable: true,
  },
  {
    name: 'description',
    label: 'Описание',
    align: 'left',
    field: 'description',
    sortable: true,
    format: (val) => (val && val.length > 50 ? `${val.substring(0, 50)}...` : val),
  },
  {
    name: 'createdAt',
    label: 'Дата создания',
    align: 'left',
    field: 'createdAt',
    sortable: true,
  },
  {
    name: 'actions',
    label: 'Действия',
    align: 'center',
    field: 'actions',
  },
];

const tablePagination = computed(() => ({
  page: itemsStore.pagination.page,
  rowsPerPage: itemsStore.pagination.rowsPerPage,
  rowsNumber: totalItems.value,
}));

const onRequest = ({ pagination }) => {
  const { page, rowsPerPage, sortBy, descending } = pagination;

  itemsStore.setPagination(page, rowsPerPage);

  if (sortBy) {
    itemsStore.setSort(sortBy, descending ? 'desc' : 'asc');
  }
};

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

const confirmDelete = (item) => {
  itemToDelete.value = item;
  showDeleteDialog.value = true;
};

const handleDelete = () => {
  if (!itemToDelete.value) return;

  itemsStore.deleteItem(itemToDelete.value.id);
  itemToDelete.value = null;
};
</script>

<template>
  <q-page class="q-pa-md">
    <div class="row q-col-gutter-md">
      <div class="col-12">
        <div class="row items-center q-mb-md">
          <div class="col">
            <h4 class="text-h4 q-my-none">
              <q-icon name="list" class="q-mr-sm" />
              Список записей
            </h4>
          </div>
          <div class="col-auto">
            <q-btn
              color="primary"
              icon="add"
              label="Создать"
              :to="{ name: 'item-create' }"
              unelevated
            />
          </div>
        </div>
      </div>

      <div class="col-12">
        <q-card>
          <q-card-section>
            <q-input
              v-model="searchQuery"
              filled
              debounce="300"
              placeholder="Поиск по названию или описанию..."
              clearable
            >
              <template #prepend>
                <q-icon name="search" />
              </template>
            </q-input>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12">
        <q-card>
          <q-table
            :rows="paginatedItems"
            :columns="columns"
            :loading="loading"
            :pagination="tablePagination"
            row-key="id"
            :rows-per-page-options="[5, 10, 20, 50]"
            flat
            bordered
            @request="onRequest"
          >
            <template #body-cell-actions="props">
              <q-td :props="props">
                <q-btn
                  flat
                  round
                  dense
                  icon="visibility"
                  color="primary"
                  size="sm"
                  :to="{ name: 'item-view', params: { id: props.row.id } }"
                  class="q-mr-xs"
                >
                  <q-tooltip>Просмотр</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  round
                  dense
                  icon="edit"
                  color="secondary"
                  size="sm"
                  :to="{ name: 'item-edit', params: { id: props.row.id } }"
                  class="q-mr-xs"
                >
                  <q-tooltip>Редактировать</q-tooltip>
                </q-btn>
                <q-btn
                  flat
                  round
                  dense
                  icon="delete"
                  color="negative"
                  size="sm"
                  @click="confirmDelete(props.row)"
                >
                  <q-tooltip>Удалить</q-tooltip>
                </q-btn>
              </q-td>
            </template>

            <template #body-cell-createdAt="props">
              <q-td :props="props">
                {{ formatDate(props.value) }}
              </q-td>
            </template>

            <template #no-data>
              <div class="full-width row flex-center text-grey-6 q-gutter-sm q-pa-lg">
                <q-icon name="inbox" size="2em" />
                <span>Нет данных для отображения</span>
              </div>
            </template>
          </q-table>
        </q-card>
      </div>
    </div>

    <q-dialog v-model="showDeleteDialog">
      <q-card>
        <q-card-section class="row items-center q-pb-none">
          <q-icon name="warning" color="negative" size="2em" class="q-mr-sm" />
          <span class="text-h6">Подтверждение удаления</span>
        </q-card-section>

        <q-card-section>
          Вы уверены, что хотите удалить запись
          <strong>"{{ itemToDelete?.title }}"</strong>?
        </q-card-section>

        <q-card-actions align="right">
          <q-btn v-close-popup flat label="Отмена" color="primary" />
          <q-btn v-close-popup flat label="Удалить" color="negative" @click="handleDelete" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>
