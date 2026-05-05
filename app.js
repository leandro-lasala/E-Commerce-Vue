// llamada datos
import { products, categories } from './datos.js';

// app js
const { createApp, ref } = Vue;

createApp({
  setup() {

    const cart = ref([]);

    const addToCart = (product)=>{
      
      const existinItem = cart.value.find(item => item.id === product.id)

      if(existinItem){
        existinItem.quantity += 1;
        alert(`✓ ${product.name} - Cantidad:${existinItem.quantity}`)
      }else{
        product.quantity = 1;
        cart.value.push(product);
        alert(`✓ ${product.name} was added to the cart`)
        console.log(cart.value);

      }

      
    }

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
        categoryStyle,
        cart,
        addToCart
    };
  },
}).mount("#app");
