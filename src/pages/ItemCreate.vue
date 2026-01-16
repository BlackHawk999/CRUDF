<script setup>
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { useItemsStore } from 'stores/items';

const router = useRouter();
const itemsStore = useItemsStore();

const loading = ref(false);

/* 🔹 reactive вместо ref({}) */
const form = reactive({
  title: '',
  description: '',
});

const onSubmit = async () => {
  loading.value = true;

  try {
    const newItem = await itemsStore.createItem({
      title: form.title,
      description: form.description,
    });

    router.push({
      name: 'item-view',
      params: { id: newItem.id },
    });
  } catch (error) {
    console.error('Ошибка создания записи:', error);
  } finally {
    loading.value = false;
  }
};

const onReset = () => {
  form.title = '';
  form.description = '';
};
</script>

<template>
  <q-page class="q-pa-md">
    <div class="row q-col-gutter-md">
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
            <span class="text-h4">Создание записи</span>
          </div>
        </div>
      </div>

      <div class="col-12 col-md-8">
        <q-card>
          <q-card-section>
            <div class="text-h6 q-mb-md">Заполните форму</div>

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
                  label="Создать"
                  type="submit"
                  color="primary"
                  :loading="loading"
                  :disable="loading"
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
            <div class="text-h6 q-mb-md">Подсказка</div>
            <q-list>
              <q-item>
                <q-item-section avatar>
                  <q-icon name="info" color="info" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Название</q-item-label>
                  <q-item-label caption> Обязательное поле, минимум 3 символа </q-item-label>
                </q-item-section>
              </q-item>
              <q-item>
                <q-item-section avatar>
                  <q-icon name="info" color="info" />
                </q-item-section>
                <q-item-section>
                  <q-item-label>Описание</q-item-label>
                  <q-item-label caption> Необязательное поле, минимум 10 символов </q-item-label>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
