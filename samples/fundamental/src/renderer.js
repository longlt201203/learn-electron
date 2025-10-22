/**
 * @type {HTMLButtonElement}
 */
const clickMeBtn = document.getElementById("clickMeBtn");
clickMeBtn.addEventListener("click", async () => {
  const version = await window.nativeAPI.getNodeVersion();
  alert(`Node.js Version: ${version}`);
});
