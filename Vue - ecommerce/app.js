// llamada datos
import { products, categories } from './datos.js';

// app js
const { createApp, ref } = Vue;

createApp({
  setup() {

    const categoryStyle = (categoryId) =>{
      const category = categories.find(c => c.id === categoryId)
      if (category) {
       return category.color;
      } else {
       return '#ccc';
     }
    };

    return {
        products,
        categories,
        categoryStyle
    };
  },
}).mount("#app");
