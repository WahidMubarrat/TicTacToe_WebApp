// main.js - robust menu handling and navigation
document.addEventListener("DOMContentLoaded", () => {
  console.log("MAIN: DOMContentLoaded");

  // compute a reliable base URL (folder containing the current HTML file)
  const baseUrl = (() => {
    const href = window.location.href;
    return href.substring(0, href.lastIndexOf("/") + 1);
  })();
  console.log("MAIN: baseUrl =", baseUrl);

  const btnPVP = document.getElementById("btn-pvp");
  const btnPVC = document.getElementById("btn-pvc");
  const btnQuit = document.getElementById("btn-quit");
  const goodbye = document.getElementById("goodbye");
  const menuButtons = document.querySelector(".menu-buttons");

  if (!btnPVP || !btnPVC || !btnQuit || !goodbye || !menuButtons) {
    console.error("MAIN: one or more DOM elements are missing. Check index.html markup.");
    return;
  }

  btnPVP.addEventListener("click", () => {
    console.log("MAIN: Player vs Player clicked");
    // navigate using computed base URL
    window.location.href = baseUrl + "playerVsPlayer.html";
  });

  btnPVC.addEventListener("click", () => {
    console.log("MAIN: Player vs Computer clicked");
    window.location.href = baseUrl + "playerVsComputer.html";
  });

  btnQuit.addEventListener("click", () => {
    console.log("MAIN: Quit clicked");
    // Try to close — if not permitted, show goodbye UI
    try {
      window.close();
    } catch (e) {
      console.warn("MAIN: window.close() not allowed by browser");
    }
    menuButtons.classList.add("hidden");
    goodbye.classList.remove("hidden");
  });

  console.log("MAIN: event listeners attached");
});
