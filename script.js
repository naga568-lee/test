const products = {
  coffee: [
    {
      name: "焦糖海鹽拿鐵",
      detail: "濃郁焦糖 · 海鹽奶霜",
      price: "NT$ 160",
      image: "https://images.unsplash.com/photo-1572449043416-55f4685c9bb7?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "Mori 手沖咖啡",
      detail: "花香果韻 · 日常精品",
      price: "NT$ 150",
      image: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "冰釀黑咖啡",
      detail: "長時間萃取 · 清甜順口",
      price: "NT$ 140",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "經典美式咖啡",
      detail: "義式濃縮 · 純粹清爽",
      price: "NT$ 120",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "濃縮咖啡",
      detail: "緊實油脂 · 強烈餘韻",
      price: "NT$ 100",
      image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "摩卡咖啡",
      detail: "巧克力香 · 綿密奶泡",
      price: "NT$ 155",
      image: "https://images.unsplash.com/photo-1578374173713-32f6ae6f3971?auto=format&fit=crop&w=800&q=85"
    }
  ],
  tea: [
    {
      name: "焙茶拿鐵",
      detail: "日本焙茶 · 柔和奶香",
      price: "NT$ 150",
      image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "蜜桃烏龍",
      detail: "香甜果實 · 清爽回甘",
      price: "NT$ 140",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "伯爵鮮奶茶",
      detail: "佛手柑香 · 經典奶茶",
      price: "NT$ 155",
      image: "https://images.unsplash.com/photo-1576092762791-dd9e9a8c0de5?auto=format&fit=crop&w=800&q=85"
    }
  ],
  bake: [
    {
      name: "奶油可頌",
      detail: "每日現烤 · 層層酥香",
      price: "NT$ 95",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "伯爵司康",
      detail: "茶香奶油 · 鬆軟內餡",
      price: "NT$ 110",
      image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=800&q=85"
    },
    {
      name: "季節水果塔",
      detail: "當季水果 · 香草卡士達",
      price: "NT$ 180",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85"
    }
  ]
};

const grid = document.querySelector(".product-grid");

function renderProducts(category) {
  grid.innerHTML = products[category].map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <div>
          <h3>${product.name}</h3>
          <p>${product.detail}</p>
        </div>
        <strong>${product.price}</strong>
      </div>
    </article>
  `).join("");
}

renderProducts("coffee");

document.querySelectorAll(".menu-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".menu-tabs button").forEach((tab) => {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderProducts(button.dataset.category);
  });
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
});
