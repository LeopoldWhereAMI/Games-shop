import type { Middleware } from "@reduxjs/toolkit";

export const createStorageMiddleware = (sliceNames: string[]): Middleware => {
  return (store) => (next) => (action) => {
    // безопасно достаём type из action (action может быть unknown)
    let type = "";
    if (typeof action === "object" && action !== null && "type" in action) {
      // ещё убедимся, что поле type — строка
      const maybeType = (action as { type: unknown }).type;
      if (typeof maybeType === "string") type = maybeType;
    }

    // разбиваем (если type пустой — получим [''] — это нормально)
    const parts = type.split("/");

    const [slice] = parts;

    // пропускаем action дальше — редьюсеры обновят state
    const result = next(action);

    const shouldSave = sliceNames.includes(slice);

    if (shouldSave) {
      const stateForSlice = (store.getState() as any)[slice];

      try {
        localStorage.setItem(slice, JSON.stringify(stateForSlice?.items ?? {}));
      } catch (e) {
        console.error("Ошибка при сохранении в localStorage:", e);
      }
    }

    return result;
  };
};
