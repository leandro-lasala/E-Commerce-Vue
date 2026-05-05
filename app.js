// llamada datos
import { products, categories } from './datos.js';

// app js
const { createApp, ref } = Vue;

createApp({
  setup() {

    const cart = ref([]);
    const showCart = ref(false);
    
    const toggleCart = ()=>{
    showCart.value = !showCart.value;
    };

    const cartCount = ref(0);



// --------------logic cart--------------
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

      cartCount.value = cart.value.reduce((total, item) => total + item.quantity, 0);

      
    }


    const removeFromCart = (productId) =>{
      const index = cart.value.findIndex(item => item.id === productId);
      if (index > -1){
        cart.value.splice(index, 1);
        cartCount.value = cart.value.reduce((total, item) => total + item.quantity, 0);
      }
      
    }

    const clearCart = () => {
     cart.value = [];
     cartCount.value = 0;
};
    // --------------logic cart--------------
    // --------------show categories--------------

    const categoryStyle = (categoryId) =>{
      const category = categories.find(c => c.id === categoryId)
      if (category) {
       return category.color;
      } else {
       return '#ccc';
     }
    };
    // --------------show categories--------------

    return {
        products,
        categories,
        categoryStyle,
        cart,
        addToCart,
        showCart,
        toggleCart,
        cartCount,
        removeFromCart,
        clearCart
    };
  },
}).mount("#app");
