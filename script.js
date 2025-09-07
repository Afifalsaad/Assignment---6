let allData = [];
let cart = [];

const showCard = () => {
  manageSpinner(true);
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      allData = data.plants;
      createCard(allData);
    });
};

const filterByCategory = (category, btn) => {
  const allBtns = document.querySelectorAll(".category-btn");
  allBtns.forEach((button) => {
    button.classList.remove("bg-[#15803d]", "text-white");
  });

  btn.classList.add("bg-[#15803d]", "text-white");

  if (category === "All") {
    createCard(allData);
  } else {
    const filtered = allData.filter((plant) => plant.category === category);
    createCard(filtered);
  }
};

const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("container").classList.add("hidden");
  } else {
    document.getElementById("spinner").classList.add("hidden");
    document.getElementById("container").classList.remove("hidden");
  }
};

const createCard = (arr) => {
  let cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  arr.forEach((data) => {
    let createModal = document.createElement("div");
    createModal.innerHTML = `
<div class="card bg-base-100 shadow-sm p-3 h-full">

    <div >
      <figure>
        <img class="w-[400px] h-[400px] md:h-[250px]" src="${data.image}" alt="" />
      </figure>
      <div>
        <h2 id="modal-title" onclick="loadModalDetails(${data.id})" class="card-title my-2">${data.name}</h2>
        <p class="text-sm text-[#4c545f]">${data.description}</p>
      </div>
    </div>
      <div class="flex justify-between mr-3 mt-2">
        <p class="bg-[#dcfce7] px-2 rounded-2xl text-sm">${data.category}</p>
        <p>৳${data.price}</p>
      </div>
      <div class="card-actions mt-2">
        <button id='cart-btn-${data.id}' class="btn text-white bg-[#15803d] w-full rounded-3xl">
          Add to card
        </button>
      </div>
  </div>
        `;

    cardContainer.appendChild(createModal);

    document
      .querySelector(`#cart-btn-${data.id}`)
      .addEventListener("click", function () {
        alert(`${data.name} added to cart`);
        addToCart(data);
      });
  });
  manageSpinner(false);
};

const addToCart = (arr) => {
  const exist = cart.find((el) => el.id === arr.id);
  if (exist) {
    exist.quantity += 1;
  } else {
    cart.push({
      id: arr.id,
      name: arr.name,
      price: arr.price,
      quantity: 1,
    });
  }
  showCart();
};

const showCart = () => {
  let cartContainer = document.getElementById("cart-container");
  cartContainer.innerHTML = "";

  let total = 0;

  cart.forEach((el) => {
    total += el.price * el.quantity;

    let cartDetails = document.createElement("div");
    cartDetails.innerHTML = `
              <div
          class="flex justify-between items-center mb-1 bg-[#f0fdf4] p-2 rounded-md">
          <div>
            <p class="text-sm">${el.name}</p>
            <p>${el.price} x ${el.quantity}</p>
          </div>
          <div class='clear-cart${el.id} hover:cursor-pointer'>
            <p>X</p>
          </div>
        </div>
    `;
    cartContainer.append(cartDetails);

    document
      .querySelector(`.clear-cart${el.id}`)
      .addEventListener("click", function () {
        cart = cart.filter((item) => item.id !== el.id);
        showCart();
        alert(`${el.name} removed from cart`);
      });
  });
  document.getElementById("total").innerText = total;
  if (cart.length === 0) {
    document.getElementById("total").innerText = 0;
  }
};

const loadModalDetails = (id) => {
  const url = `https://openapi.programming-hero.com/api/plant/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => showModal(data.plants));
};

const showModal = (word) => {
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
              <h3 class="text-lg font-bold mb-3">${word.name}</h3>
            <img class="rounded-md h-[300px] w-[400px]" src="${word.image}" alt="">
            <p class='my-3'> <span class="font-semibold">Category</span>: ${word.category}</p>
            <p class='my-3'> <span class='font-semibold'>Price</span>: ৳${word.price}</p>
            <p> <span class='font-semibold'>Description</span>: ${word.description}</p>
  `;
  document.getElementById("my_modal_5").showModal();
};

showCard();
