const MOCK_TEMP = 20;

function getIcon(temp) {
  if (temp === 20) return "⛅";
  
  return "⛅";
}

// Show / hide helpers
function show(el) { el.classList.add("show"); }
function hide(el) { el.classList.remove("show"); }

function getWeather() {
  const name   = document.getElementById("name").value.trim();
  const city   = document.getElementById("city").value.trim();
  const result = document.getElementById("result");
  const err    = document.getElementById("err");
  const errMsg = document.getElementById("errMsg");

  // Reset
  hide(result);
  hide(err);

  // Validation
  if (!name && !city) {
    errMsg.textContent = " Please enter your name and city.";
    show(err);
    return;
  }
  if (!name) {
    errMsg.textContent = " Please enter your name.";
    show(err);
    return;
  }
  if (!city) {
    errMsg.textContent = " Please enter a city.";
    show(err);
    return;
  }

  // ---- Simulate a small loading delay (remove when using real API) ----
  const btn     = document.getElementById("btn");
  const btnText = document.getElementById("btnText");
  const btnArr  = document.getElementById("btnArr");

  btn.disabled    = true;
  btnText.textContent = "FETCHING...";
  btnArr.textContent  = "⏳";

  setTimeout(() => {
    btn.disabled    = false;
    btnText.textContent = "GET WEATHER";
    btnArr.textContent  = "→";

    // ---- Display results ----
    const temp = MOCK_TEMP;  // swap with API call later

    document.getElementById("rIcon").textContent = getIcon(temp);
    document.getElementById("rLoc").textContent  = city.toUpperCase();
    document.getElementById("rMsg").textContent  =
      `Hey ${name}, the temperature is`;
    document.getElementById("rTemp").textContent = `${temp}°C`;
    

    show(result);
  }, 700);
}
