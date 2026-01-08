// Определение текущего шага по URL
const currentStep = window.location.pathname.split("/").pop() || "image";
const stepOrder = ["image", "pattern", "facade", "overlay", "result"];

// ======= Меню =======
const menuLinks = document.querySelectorAll(".viz-menu a");
menuLinks.forEach((link) => {
  const step = link.getAttribute("href").split("/").pop();
  if (step === currentStep) link.classList.add("active");

  // Разрешаем клик только на предыдущие шаги
  if (stepOrder.indexOf(step) > stepOrder.indexOf(currentStep)) {
    link.classList.add("disabled");
  }
});

// ======= ШАГ 1: загрузка изображения =======
const imageInput = document.getElementById("imageInput");
if (imageInput) {
  const previewImage = document.getElementById("previewImage");
  const uploadPrompt = document.getElementById("uploadPrompt");
  const uploadControls = document.getElementById("uploadControls");
  const imagePreviewContainer = document.getElementById("imagePreviewContainer");

  imageInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const imageData = ev.target.result;
        previewImage.src = imageData;
        localStorage.setItem("uploadedImage", imageData);
  
        uploadPrompt.style.display = "none";
        document.getElementById("uploadBox").style.display = "none";
        imagePreviewContainer.style.display = "flex";
        uploadControls.style.display = "flex";
      };
      reader.readAsDataURL(file);
    } else {
      alert("Пожалуйста, выберите файл изображения.");
    }
  });

  document.getElementById("removeImage").addEventListener("click", () => {
    imageInput.value = "";
    previewImage.src = "";
    imagePreviewContainer.style.display = "none";
    document.getElementById("uploadBox").style.display = "flex";
    uploadPrompt.style.display = "block";
    uploadControls.style.display = "none";
    localStorage.removeItem("uploadedImage");
  });

  document.getElementById("nextStep1").addEventListener("click", () => {
    window.location.href = "/visualizer/pattern";
  });
}

// ======= ШАГ 2 =======
const nextStep2 = document.getElementById("nextStep2");
if (nextStep2) {
  const storedImage = localStorage.getItem("uploadedImage");
  if (storedImage) {
    const img = document.getElementById("uploadedImagePreview");
    img.src = storedImage;
  }

  nextStep2.addEventListener("click", () => {
    window.location.href = "/visualizer/facade";
  });
}

// ======= ШАГ 3: загрузка или выбор фасада =======
const facadeInput = document.getElementById("facadeInput");
if (facadeInput) {
  const facadePreview = document.getElementById("facadePreview");
  const facadePrompt = document.getElementById("facadePrompt");
  const facadeControls = document.getElementById("facadeControls");
  const facadePreviewContainer = document.getElementById("facadePreviewContainer");
  const facadeUploadBox = document.getElementById("facadeUploadBox");
  const facadeGallery = document.querySelector(".facade-gallery");
  const facadeLeft = document.querySelector(".facade-left");

  // === загрузка пользовательского фасада ===
  facadeInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        facadePreview.src = ev.target.result;
        facadePreviewContainer.style.display = "flex";
        facadeUploadBox.style.display = "none";
        facadeControls.style.display = "flex";
        if (facadeGallery) facadeGallery.style.display = "none";
        if (facadeLeft) facadeLeft.classList.add("wide"); // центрируем без галереи
      };
      reader.readAsDataURL(file);
      localStorage.setItem("selectedFacade", URL.createObjectURL(file));
    }
  });

  // === выбор готового фасада из галереи ===
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((img) => {
    img.addEventListener("click", () => {
      facadePreview.src = img.src;
      facadePreviewContainer.style.display = "flex";
      facadeUploadBox.style.display = "none";
      facadeControls.style.display = "flex";
      localStorage.setItem("selectedFacade", img.src);

      galleryItems.forEach((i) => i.classList.remove("selected"));
      img.classList.add("selected");

      if (facadeGallery) facadeGallery.style.display = "none";
      if (facadeLeft) facadeLeft.classList.add("wide"); // центрируем
    });
  });

  // === кнопка удаления ===
  document.getElementById("removeFacade").addEventListener("click", () => {
    facadeInput.value = "";
    facadePreview.src = "";
    facadePreviewContainer.style.display = "none";
    facadeUploadBox.style.display = "flex";
    facadeControls.style.display = "none";
    galleryItems.forEach((i) => i.classList.remove("selected"));
    localStorage.removeItem("selectedFacade");

    if (facadeGallery) facadeGallery.style.display = "block";
    if (facadeLeft) facadeLeft.classList.remove("wide"); // возвращаем старое выравнивание
  });

  // === переход дальше ===
  document.getElementById("nextStep3").addEventListener("click", () => {
    window.location.href = "/visualizer/overlay";
  });
}