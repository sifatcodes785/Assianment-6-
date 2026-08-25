function loadLevels() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLevels(data.data));
}

function displayLevels(data) {
  const levelContainer = document.getElementById("allLevels");
  for (let dat of data) {
    const levelDiv = document.createElement("div");
    levelDiv.innerHTML = `<button class="btn btn-outline btn-primary w-[230px] h-[40px] rounded-sm">
      <img src="assets/fa-book-open.png" alt="" />
      ${dat.lessonName}
    </button>`;
    levelContainer.append(levelDiv);
  }
}
loadLevels();

function loadCard() {
  fetch`https://openapi.programming-hero.com/api/level/5`
    .then((res) => res.json())
    .then((data) => displayCard(data.data));
}
function displayCard(data) {
  for (let dat of data) {
    console.log(dat);
    const cardContainer = document.getElementById("cardContainer");
    const cardDiv = document.createElement("div");
    cardDiv.innerHTML = `
  <div
            class="bg-[white] w-[547px] h-[372px] shadow text-center py-[70px] rounded-xl"
          >
            <h1 class="text-4xl font-bold">${dat.word}</h1>
            <br />
            <p class="text-xl">${dat.meaning}</p>
            <br />
            <p class="text-4xl">"${dat.pronunciation}"</p>
          </div>
  
  `;
    cardContainer.append(cardDiv);
  }
}
loadCard();

//"id": 146,
//"level": 5,
// "word": "Quixotic",
// "meaning": "অসম্ভব ও আবেগপ্রবণ",
//  "pronunciation": "কুইক্সটিক"
