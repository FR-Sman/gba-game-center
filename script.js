function startGame() {
  const library = document.getElementById("library");
  const player = document.getElementById("player-section");
  const game = document.getElementById("game");

  library.hidden = true;
  player.hidden = false;

  // আগের instance থাকলে clear
  game.innerHTML = "";

  // ===== EmulatorJS Config =====
  window.EJS_player = "#game";
  window.EJS_core = "gba"; // mgba core
  window.EJS_gameName = "Pokemon FireRed";
  window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";

  // ROM path - Live Server দিয়ে চালালে relative path ঠিক আছে
  window.EJS_gameUrl = "games/pokemon-fire-red.gba";

  // Optional but helpful
  window.EJS_startOnLoaded = false; // false রাখো যাতে "Start Game" button দেখা যায়
  window.EJS_DEBUG_XX = true; // console-এ log দেখার জন্য
  window.EJS_color = "#2685ff"; // UI color
  window.EJS_backgroundColor = "#000000";

  // Loader load
  const script = document.createElement("script");
  script.src = "https://cdn.emulatorjs.org/stable/data/loader.js";

  script.onload = function () {
    console.log("✅ EmulatorJS loader loaded");
  };

  script.onerror = function () {
    console.error("❌ EmulatorJS loader failed to load");
    alert("EmulatorJS load failed. Internet connection check করো।");
  };

  document.body.appendChild(script);
}
