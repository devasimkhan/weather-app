

const weather = async (e) => {
  e.preventDefault();


  const respond = await fetch( `https://api.weatherapi.com/v1/forecast.json?key=6da3bfedc6a84c66bdd153715262503&q=${input.value.trim()}&days=5&aqi=yes&alerts=yes`);

  const data = await respond.json();

  showData(data.forecast.forecastday);
  console.log(data)
};

let form = document.querySelector('form');
let input = document.querySelector('input');

let boxes = [
  document.getElementById("box-1"),
  document.getElementById("box-2"),
  document.getElementById("box-3"),
  document.getElementById("box-4"),
  document.getElementById("box-5")
];
form.addEventListener('submit', weather);

function showData(days) {
  days.forEach((day, index) => {
    boxes[index].innerHTML = `
      <h2 class="font-bold text-lg">
        ${day.date}
      </h2>

      <img class="mx-auto"
        src="https:${day.day.condition.icon}"
      />

      <p class="text-xl font-semibold">
        ${day.day.avgtemp_c}°C
      </p>

      <p>
        ${day.day.condition.text}
      </p>
    `;
  });
}