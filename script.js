// SDMS browser prototype: uses generated sample values only.
// It is not connected to physical sensors, ESP32 or Firebase.

const elements = {
  smoke: document.getElementById("smokeValue"),
  co: document.getElementById("coValue"),
  temp: document.getElementById("tempValue"),
  humidity: document.getElementById("humidityValue"),
  zone: document.getElementById("zoneStatus"),
  alertBox: document.getElementById("alertBox"),
  alertTitle: document.getElementById("alertTitle"),
  alertMessage: document.getElementById("alertMessage"),
  updated: document.getElementById("lastUpdated"),
  history: document.getElementById("history")
};

function getAlert(readings) {
  // Severe thresholds take priority over warning and advisory.
  if (readings.smoke > 1000 || readings.temp > 57 || readings.co > 200) {
    return { level: "Severe", message: "Dangerous sample reading. Follow the appropriate safety procedure." };
  }
  if (readings.smoke > 600 || readings.co > 50) {
    return { level: "Warning", message: "A sample reading crossed a warning threshold. Check the affected zone." };
  }
  if (readings.smoke > 300) {
    return { level: "Advisory", message: "A sample smoke reading is above the advisory threshold. Continue monitoring." };
  }
  return { level: "Normal", message: "Readings are currently within the sample limits." };
}

function renderReadings(readings) {
  elements.smoke.textContent = `${readings.smoke} ppm`;
  elements.co.textContent = `${readings.co} ppm`;
  elements.temp.textContent = `${readings.temp} °C`;
  elements.humidity.textContent = `${readings.humidity}%`;

  const alert = getAlert(readings);
  const key = alert.level.toLowerCase();
  elements.zone.className = `status ${key}`;
  elements.zone.textContent = alert.level;
  elements.alertBox.className = `alert ${key}-alert`;
  elements.alertTitle.textContent = alert.level === "Normal" ? "No active alert" : `${alert.level} alert`;
  elements.alertMessage.textContent = alert.message;
  elements.updated.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;

  if (alert.level !== "Normal") {
    const item = document.createElement("li");
    item.textContent = `${new Date().toLocaleTimeString()} — ${alert.level}: ${alert.message}`;
    if (elements.history.querySelector(".empty")) elements.history.innerHTML = "";
    elements.history.prepend(item);
  }
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.getElementById("simulateBtn").addEventListener("click", () => {
  const sampleReadings = {
    smoke: randomInt(80, 1150),
    co: randomInt(5, 220),
    temp: randomInt(22, 62),
    humidity: randomInt(30, 80)
  };
  renderReadings(sampleReadings);
});

document.getElementById("clearBtn").addEventListener("click", () => {
  elements.history.innerHTML = '<li class="empty">No alerts recorded in this session.</li>';
});

// Initial example readings shown when the page opens.
renderReadings({ smoke: 180, co: 18, temp: 29, humidity: 55 });
