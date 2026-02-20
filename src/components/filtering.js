import {createComparison, defaultRules} from "../lib/compare.js";

// @todo: #4.3 — настроить компаратор
const compare = createComparison(defaultRules);
export function initFiltering(elements, indexes) {
    Object.keys(indexes)                                    // Получаем ключи из объекта
      .forEach((elementName) => {                        // Перебираем по именам
        elements[elementName].append(                    // в каждый элемент добавляем опции
            ...Object.values(indexes[elementName])        // формируем массив имён, значений опций
                      .map(name => {         
                        const option = document.createElement('option');
                        option.value = name;
                        option.textContent = name;               // используйте name как значение и текстовое содержимое
                        return option;                                // @todo: создать и вернуть тег опции
                      })
        )
     })
    // @todo: #4.1 — заполнить выпадающие списки опциями

    return (data, state, action) => {
        // @todo: #4.2 — обработать очистку поля
        const preparedState = { ...state};

        if(state.totalFrom || state.totalTo) {
          preparedState.total = [
            state.totalFrom ? Number(state.totalFrom) : undefined,
            state.totalTo ? Number(state.totalTo) : undefined
          ];
        }

        delete preparedState.totalFrom;
        delete preparedState.totalTo;

        // @todo: #4.5 — отфильтровать данные используя компаратор
        return data.filter(row => compare(row, preparedState));
    }
}