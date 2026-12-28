const modal = document.querySelector(".project-modal");
const modalTitle = document.querySelector("#project-modal-title");
const modalDescription = document.querySelector("#project-modal-description");
const modalImage = document.querySelector(".project-modal-image");

document.querySelectorAll(".view-project-button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    const visual = card.querySelector(".project-visual").cloneNode(true);

    modalTitle.textContent = button.dataset.projectTitle;
    modalDescription.textContent = button.dataset.projectDescription;
    modalImage.replaceChildren(visual);
    modal.showModal();
  });
});

document.querySelector(".project-modal-close").addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

document.querySelectorAll(".download-project-button").forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.downloadTitle;
    const description = button.dataset.downloadDescription;
    const content = `${title}\n\n${description}\n`;
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
});
