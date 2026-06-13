const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", () => {
  const location = document.getElementById("locationInput").value;

  if (location === "") {
    alert("Enter a location");
    return;
  }

  alert(`Searching routes in ${location}`);
});
