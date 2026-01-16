<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="text-weight-bold">
          <a href="/" class="link text-white text">Todo Application</a>
        </q-toolbar-title>

        <q-space />

        <q-btn flat round dense icon="account_circle" />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      bordered
      class="bg-grey-1"
      :width="280"
      :breakpoint="1024"
    >
      <q-list>
        <q-item-label header class="text-grey-8"> Навигация </q-item-label>

        <q-item
          v-ripple
          clickable
          :to="{ name: 'dashboard' }"
          exact
          active-class="bg-primary text-white"
        >
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>

          <q-item-section> Dashboard </q-item-section>
        </q-item>

        <q-item v-ripple clickable :to="{ name: 'items' }" active-class="bg-primary text-white">
          <q-item-section avatar>
            <q-icon name="list" />
          </q-item-section>

          <q-item-section> Список записей </q-item-section>
        </q-item>

        <q-item
          v-ripple
          clickable
          :to="{ name: 'item-create' }"
          active-class="bg-primary text-white"
        >
          <q-item-section avatar>
            <q-icon name="add_circle" />
          </q-item-section>

          <q-item-section> Создать запись </q-item-section>
        </q-item>

        <q-separator spaced />

        <q-item-label header class="text-grey-8"> Статистика </q-item-label>

        <q-item>
          <q-item-section avatar>
            <q-icon name="inventory_2" color="primary" />
          </q-item-section>

          <q-item-section>
            <q-item-label>Всего записей</q-item-label>
            <q-item-label caption>{{ totalItems }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useItemsStore } from 'stores/items';

const leftDrawerOpen = ref(false);

const itemsStore = useItemsStore();
const totalItems = computed(() => itemsStore.totalItems);

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};
</script>

<style lang="scss" scoped>
.q-drawer {
  .q-item {
    border-radius: 8px;
    margin: 4px 8px;
  }
}

.link {
  text-decoration: none;
}
</style>
