document.getElementById("year").textContent = new Date().getFullYear();
const content = document.getElementById("content");

const API_URL = "https://api.thedogapi.com/v1";

async function fetchRandomDog() {
  content.innerHTML = "<p>Loading your eggdog...</p>";
  try {
    const response = await fetch(`${API_URL}/images/search`);
    const data = await response.json();
    const dog = data[0];
    content.innerHTML = `
      <h2>Random Eggdog</h2>
      <img src="${dog.url}" alt="Random Dog">
    `;
  } catch (err) {
    content.innerHTML = `<p>🐾 Error fetching data.</p>`;
  }
}

async function fetchBreedList() {
  content.innerHTML = "<p>Fetching breeds...</p>";
  try {
    const response = await fetch(`${API_URL}/breeds`);
    const breeds = await response.json();
    const randomBreeds = [];
    while (randomBreeds.length < 10) {
      const randomIndex = Math.floor(Math.random() * breeds.length);
      const breed = breeds[randomIndex];
      if (!randomBreeds.includes(breed)) {
        randomBreeds.push(breed);
      }
    }

    const list = randomBreeds.map((b) => `<li>${b.name}</li>`).join("");

    content.innerHTML = `
      <h2>Top Eggdog Breeds</h2>
      <ul>${list}</ul>
    `;
  } catch (err) {
    content.innerHTML = `<p>🐾 Error loading breeds.</p>`;
  }
}

document.getElementById("random-dog").addEventListener("click", fetchRandomDog);
document.getElementById("breed-list").addEventListener("click", fetchBreedList);
