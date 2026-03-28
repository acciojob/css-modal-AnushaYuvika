//your JS code here. If required.
const btn = document.getElementById("openModal");
const modal = document.querySelector(".modal-content");
const close = document.querySelector(".close-modal");

btn.addEventListener("click", () => {
	modal.style.visibility = "visible";
});

close.addEventListener("click", () => {
	modal.style.visibility = "hidden";
})
