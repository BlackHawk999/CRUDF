export function useDateFormat() {
  const formatDate = (dateString, options = {}) => {
    if (!dateString) return '';

    const date = new Date(dateString);
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };

    return date.toLocaleDateString('ru-RU', { ...defaultOptions, ...options });
  };

  const formatDateShort = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  return {
    formatDate,
    formatDateShort,
  };
}
