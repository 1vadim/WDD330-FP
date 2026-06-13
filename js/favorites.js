const container = document.getElementById("favoritesContainer");

const routes = JSON.parse(localStorage.getItem("routes")) || [];

if (routes.length === 0) {
  container.innerHTML = "<p>No saved routes.</p>";
} else {
  routes.forEach((route, index) => {
    const card = document.createElement("div");

    card.className = "favorite-item";

    card.innerHTML = `
            <h3>${route.name}</h3>
            <p>${route.distance}</p>
            <p>${route.difficulty}</p>

            <button onclick="deleteRoute(${index})">
                Delete
            </button>
        `;

    container.appendChild(card);
  });
}

function deleteRoute(index) {
  routes.splice(index, 1);

  localStorage.setItem("routes", JSON.stringify(routes));

  location.reload();
}
