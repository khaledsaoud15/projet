const container = document.querySelector("#container");
const cart_text = document.querySelector("#cart-text");
const main = document.querySelector("#main");
const popup = document.querySelector("#pop-up");
const tbody = document.querySelector("#cart-items");
const total = document.querySelector("#total");

const cart = JSON.parse(localStorage.getItem("cart")) || [];
console.log(cart);

let switcher = false;

const animatePopUp = () => {
  gsap.from("#pop-up", {
    duration: 1,
    x: -50,
    opacity: 0,
    ease: "power2.inOut",
  });

  gsap.to("#pop-up", {
    duration: 1,
    delay: 1.2,
    x: "-50%",
    opacity: 1,
    ease: "power2.inOut",
  });
};

cart_text.addEventListener("click", () => {
  if (switcher) {
    popup.classList.add("hidden");
    popup.classList.remove("flex");
    main.classList.remove("hidden");
    main.classList.add("block");
  } else {
    popup.classList.remove("hidden");
    popup.classList.add("flex");
    main.classList.add("hidden");
    main.classList.remove("block");
  }

  animatePopUp();
  switcher = !switcher;
});

const render = () => {
  products.map((p) => {
    container.innerHTML += `
        <div class="flex flex-col gap-4 p-4 h-fit bg-gray-100 rounded">
          <img src="${p.image}" alt="${
      p.name
    }" class="w-full h-[40vh] object-cover rounded-lg" />
            <h3 class="text-lg font-semibold text-center">${p.name}</h3>
            <p class="text-center text-gray-600">$${p.price.toFixed(2)}</p>
            <button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300" onclick="addToCart(${
              p.id
            })">
              Add to Cart   
            </button>
        </div>
        `;
  });
};

render();

const addToCart = (id) => {
  const inCart = cart.find((el) => el.id === id);
  if (inCart) {
    inCart.quantity += 1;
    inCart.totalPrice = inCart.price * inCart.quantity;
    localStorage.setItem("cart", JSON.stringify(cart));
  } else {
    const product = products.find((el) => el.id === id);
    cart.push({ ...product, quantity: 1, totalPrice: product.price });
    localStorage.setItem("cart", JSON.stringify(cart));
  }
  renderItemsInCart();
  calcTotalPrice();
};

const renderItemsInCart = () => {
  tbody.innerHTML = "";
  cart.map((item) => {
    tbody.innerHTML += `
        <tr class="border-b">
            <td class="py-2 px-4">
            <img src=${item.image} class="h-[10vh] w-[10vh] object-cover"/>
            </td>
            <td class="py-2 px-4">${item.name}</td>
            <td class="py-2 px-4">$${item.price.toFixed(2)}</td>
            <td class="py-2 px-4">${item.quantity}</td>
            <td class="py-2 px-4">$${item.totalPrice.toFixed(2)}</td>
            <td class="py-2 px-4">
            <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition duration-300" onclick="removeFromCart(${
              item.id
            })">
            Remove
            </button>
            </td>
            </tr>
            `;
  });
};
renderItemsInCart();

const calcTotalPrice = () => {
  const totalPrice = cart.reduce((acc, item) => acc + item.totalPrice, 0);
  total.innerHTML = `Total: $${totalPrice.toFixed(2)}`;
  localStorage.setItem("cart", JSON.stringify(cart));
};

const removeFromCart = (id) => {
  const el = cart.find((item) => item.id === id);
  if (el.quantity > 1) {
    el.quantity -= 1;
    el.totalPrice = el.price * el.quantity;
  } else {
    cart.splice(cart.indexOf(el), 1);
  }
  renderItemsInCart();
  calcTotalPrice();
  localStorage.setItem("cart", JSON.stringify(cart));
};

removeFromCart();
