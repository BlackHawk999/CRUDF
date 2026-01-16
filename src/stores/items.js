import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { Notify } from 'quasar';

const STORAGE_KEY = 'furor-todo-items';

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Ошибка загрузки данных из localStorage:', error);
    return [];
  }
};

const saveToStorage = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Ошибка сохранения данных в localStorage:', error);
  }
};

export const useItemsStore = defineStore('items', () => {
  const items = ref(loadFromStorage());
  const loading = ref(false);
  const searchQuery = ref('');
  const sortBy = ref('createdAt');
  const sortOrder = ref('desc'); // 'asc' | 'desc'
  const pagination = ref({
    page: 1,
    rowsPerPage: 10,
  });

  const filteredItems = computed(() => {
    let result = [...items.value];

    if (searchQuery.value.trim()) {
      const query = searchQuery.value.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => {
      let aVal = a[sortBy.value];
      let bVal = b[sortBy.value];

      if (sortBy.value === 'createdAt') {
        aVal = Number(aVal);
        bVal = Number(bVal);
      } else {
        aVal = String(aVal).toLowerCase();
        bVal = String(bVal).toLowerCase();
      }

      if (sortOrder.value === 'asc') {
        return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
      } else {
        return aVal < bVal ? 1 : aVal > bVal ? -1 : 0;
      }
    });

    return result;
  });

  const paginatedItems = computed(() => {
    const start = (pagination.value.page - 1) * pagination.value.rowsPerPage;
    const end = start + pagination.value.rowsPerPage;
    return filteredItems.value.slice(start, end);
  });

  const totalItems = computed(() => filteredItems.value.length);

  const totalPages = computed(() => Math.ceil(totalItems.value / pagination.value.rowsPerPage));

  // Actions
  const createItem = (itemData) => {
    loading.value = true;
    try {
      const newItem = {
        id: crypto.randomUUID(),
        title: itemData.title,
        description: itemData.description,
        createdAt: Date.now(),
      };

      items.value.push(newItem);
      saveToStorage(items.value);

      Notify.create({
        type: 'positive',
        message: 'Запись успешно создана',
        position: 'top',
      });

      return newItem;
    } catch (error) {
      Notify.create({
        type: 'negative',
        message: 'Ошибка при создании записи',
        position: 'top',
      });
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const updateItem = (id, itemData) => {
    loading.value = true;
    try {
      const index = items.value.findIndex((item) => item.id === id);
      if (index === -1) {
        throw new Error('Запись не найдена');
      }

      items.value[index] = {
        ...items.value[index],
        title: itemData.title,
        description: itemData.description,
      };

      saveToStorage(items.value);

      Notify.create({
        type: 'positive',
        message: 'Запись успешно обновлена',
        position: 'top',
      });

      return items.value[index];
    } catch (error) {
      Notify.create({
        type: 'negative',
        message: 'Ошибка при обновлении записи',
        position: 'top',
      });
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const deleteItem = (id) => {
    loading.value = true;
    try {
      const index = items.value.findIndex((item) => item.id === id);
      if (index === -1) {
        throw new Error('Запись не найдена');
      }

      items.value.splice(index, 1);
      saveToStorage(items.value);

      if (paginatedItems.value.length === 0 && pagination.value.page > 1) {
        pagination.value.page -= 1;
      }

      Notify.create({
        type: 'positive',
        message: 'Запись успешно удалена',
        position: 'top',
      });
    } catch (error) {
      Notify.create({
        type: 'negative',
        message: 'Ошибка при удалении записи',
        position: 'top',
      });
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const getItemById = (id) => {
    return items.value.find((item) => item.id === id);
  };

  const setSearchQuery = (query) => {
    searchQuery.value = query;
    pagination.value.page = 1;
  };

  const setSort = (column, order) => {
    sortBy.value = column;
    sortOrder.value = order;
  };

  const setPagination = (page, rowsPerPage) => {
    pagination.value.page = page;
    pagination.value.rowsPerPage = rowsPerPage;
  };

  return {
    // State
    items,
    loading,
    searchQuery,
    sortBy,
    sortOrder,
    pagination,
    // Getters
    filteredItems,
    paginatedItems,
    totalItems,
    totalPages,
    // Actions
    createItem,
    updateItem,
    deleteItem,
    getItemById,
    setSearchQuery,
    setSort,
    setPagination,
  };
});
