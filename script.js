const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const forms = document.querySelectorAll(".lead-form");
const dialogTriggers = document.querySelectorAll("[data-open-dialog]");
const closeDialogButtons = document.querySelectorAll("[data-close-dialog]");
const dialogs = document.querySelectorAll(".legal-dialog");

const leadEmail = "elena.albizu@gmail.com";
const successMessage = "Gracias. Hemos preparado un correo para solicitar información sobre Nozomi.";
const errorMessage = "Revisa los campos obligatorios para que podamos avisarte correctamente.";

function setMenuState(isOpen) {
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
  navLinks?.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuState(!isOpen);
});

navItems.forEach((item) => {
  item.addEventListener("click", () => setMenuState(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuState(false);
  }
});

function openDialog(dialogId) {
  const dialog = document.getElementById(dialogId);
  if (!dialog || typeof dialog.showModal !== "function") {
    window.location.hash = dialogId;
    return;
  }

  setMenuState(false);
  if (!dialog.open) {
    dialog.showModal();
  }
  document.body.classList.add("dialog-open");
}

function closeDialog(dialog) {
  if (dialog?.open) {
    dialog.close();
  }
}

dialogTriggers.forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openDialog(trigger.dataset.openDialog);
  });
});

closeDialogButtons.forEach((button) => {
  button.addEventListener("click", () => {
    closeDialog(button.closest("dialog"));
  });
});

dialogs.forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeDialog(dialog);
    }
  });

  dialog.addEventListener("close", () => {
    const anyDialogOpen = Array.from(dialogs).some((item) => item.open);
    document.body.classList.toggle("dialog-open", anyDialogOpen);
  });
});

const initialDialogId = window.location.hash.replace("#", "");
if (document.getElementById(initialDialogId)?.classList.contains("legal-dialog")) {
  openDialog(initialDialogId);
}

function readFormData(form) {
  const field = (name) => form.elements[name];

  return {
    nombre: field("nombre")?.value.trim() || "",
    contacto: field("contacto")?.value.trim() || "",
    ciudad: field("ciudad")?.value.trim() || "",
    rangoEdad: field("rangoEdad")?.value || "",
    actividadPreferida: field("actividadPreferida")?.value || "",
    haPagadoUltimos6Meses: field("haPagadoUltimos6Meses")?.value || "",
    dondeAcude: field("dondeAcude")?.value.trim() || "",
    barreras: field("barreras")?.value.trim() || "",
    aceptaInformacion: Boolean(field("aceptaInformacion")?.checked),
  };
}

function showMessage(form, message, type = "success") {
  const messageNode = form.querySelector(".form-message");
  if (!messageNode) return;

  messageNode.textContent = message;
  messageNode.classList.toggle("is-error", type === "error");
}

function setSubmitting(form, isSubmitting) {
  form.classList.toggle("is-submitting", isSubmitting);
  const button = form.querySelector("button[type='submit']");
  if (!button) return;

  button.disabled = isSubmitting;
  button.dataset.originalText ||= button.textContent;
  button.textContent = isSubmitting ? "Enviando..." : button.dataset.originalText;
}

function buildLeadEmail(form, data) {
  const subject = form.dataset.formName === "final"
    ? "Quiero recibir información sobre Nozomi"
    : "Quiero participar en Nozomi";

  const lines = [
    "Hola Elena,",
    "",
    "Me gustaría recibir información sobre las primeras experiencias Nozomi.",
    "",
    "Mis datos:",
    `Nombre: ${data.nombre}`,
    `Contacto: ${data.contacto}`,
    `Ciudad: ${data.ciudad}`,
    `Rango de edad: ${data.rangoEdad}`,
    `Actividad preferida: ${data.actividadPreferida}`,
  ];

  if (data.haPagadoUltimos6Meses) {
    lines.push(`Ha pagado por experiencias similares en los últimos 6 meses: ${data.haPagadoUltimos6Meses}`);
  }

  if (data.dondeAcude) {
    lines.push(`Dónde suele descubrir planes: ${data.dondeAcude}`);
  }

  if (data.barreras) {
    lines.push(`Barreras principales: ${data.barreras}`);
  }

  lines.push("", "Gracias.");

  return `mailto:${leadEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

async function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;

  showMessage(form, "");

  if (!form.checkValidity()) {
    showMessage(form, errorMessage, "error");
    form.reportValidity();
    return;
  }

  const data = readFormData(form);
  setSubmitting(form, true);

  await new Promise((resolve) => window.setTimeout(resolve, 650));

  console.log("Lead Nozomi pendiente de conectar con CRM o herramienta externa:", {
    origenFormulario: form.dataset.formName || "landing",
    ...data,
  });

  window.location.href = buildLeadEmail(form, data);
  form.reset();
  setSubmitting(form, false);
  showMessage(form, successMessage);
}

forms.forEach((form) => {
  form.addEventListener("submit", handleSubmit);
});
