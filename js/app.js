const saveBtn = document.getElementById("saveRoute");

saveBtn.addEventListener("click", () => {
  const route = {
    name: "Sample Route",
    distance: "35 km",
    difficulty: "Medium",
  };

  let favorites = JSON.parse(localStorage.getItem("routes")) || [];

  favorites.push(route);

  localStorage.setItem("routes", JSON.stringify(favorites));

  alert("Route saved");
});
