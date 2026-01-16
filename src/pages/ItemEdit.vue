<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useItemsStore } from 'stores/items';

const route = useRoute();
const router = useRouter();
const itemsStore = useItemsStore();

const loading = ref(true);
const saving = ref(false);

const item = computed(() => {
  return itemsStore.getItemById(route.params.id);
});

const form = ref({
  title: '',
  description: '',
});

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

const onSubmit = async () => {
  saving.value = true;
  try {
    itemsStore.updateItem(route.params.id, {
      title: form.value.title,
      description: form.value.description,
    });

    router.push({ name: 'item-view', params: { id: route.params.id } });
  } catch (error) {
    console.error('Ошибка обновления записи:', error);
  } finally {
    saving.value = false;
  }
};

const onReset = () => {
  if (item.value) {
    form.value = {
      title: item.value.title,
      description: item.value.description,
    };
  }
};

onMounted(() => {
  if (item.value) {
    form.value = {
      title: item.value.title,
      description: item.value.description,
    };
  }
  loading.value = false;
});
</script>

<template>
  <q-page class="q-pa-md">
    <div v-if="loading && !item" class="flex flex-center" style="min-height: 200px">
      <q-spinner color="primary" size="3em" />
    </div>

    <div v-else-if="item" class="row q-col-gutter-md">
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
              @click="$router.back()"
            />
            <span class="text-h4">Редактирование записи</span>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Измените данные</div>

            <q-form class="q-gutter-md" @submit="onSubmit" @reset="onReset">
              <q-input
                v-model="form.title"
                label="Название *"
                hint="Введите название записи"
                :rules="[
                  (val) => (val && val.length > 0) || 'Поле обязательно для заполнения',
                  (val) =>
                    (val && val.length >= 3) || 'Название должно содержать минимум 3 символа',
                ]"
                filled
                lazy-rules
              />

              <q-input
                v-model="form.description"
                label="Описание"
                hint="Введите описание записи"
                type="textarea"
                filled
                rows="5"
                :rules="[
                  (val) =>
                    !val || val.length >= 10 || 'Описание должно содержать минимум 10 символов',
                ]"
                lazy-rules
              />

              <div>
                <q-btn
                  label="Сохранить"
                  type="submit"
                  color="primary"
                  :loading="saving"
                  unelevated
                  class="q-mr-sm"
                />
                <q-btn label="Сбросить" type="reset" color="primary" flat class="q-mr-sm" />
                <q-btn label="Отмена" color="grey" flat @click="$router.back()" />
              </div>
            </q-form>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-4">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Информация</div>
            <q-list>
              <q-item>
                <q-item-section>
                  <q-item-label caption>Дата создания</q-item-label>
                  <q-item-label>{{ formatDate(item.createdAt) }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section>
                  <q-item-label caption>ID</q-item-label>
                  <q-item-label class="text-grey-6">{{ item.id }}</q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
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
  </q-page>
</template>
