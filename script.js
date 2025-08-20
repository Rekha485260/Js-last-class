// Fetch products from Fake Store API
fetch("https://fakestoreapi.com/products")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("products");

    data.forEach(product => {
      const div = document.createElement("div");
      div.classList.add("product");

      div.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3>${product.title}</h3>
        <p class="price">$${product.price}</p>
        <p>${product.category}</p>
      `;

      container.appendChild(div);
    });
  })
  .catch(error => console.error("Error fetching products:", error));