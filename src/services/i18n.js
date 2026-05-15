// Internationalization (i18n) utilities
const translations = {
  en: {
    common: {
      loading: "Loading...",
      error: "An error occurred",
      success: "Success!",
      cancel: "Cancel",
      submit: "Submit",
      save: "Save",
      delete: "Delete",
      edit: "Edit",
      close: "Close"
    },
    property: {
      title: "Title",
      description: "Description",
      price: "Price",
      bedrooms: "Bedrooms",
      bathrooms: "Bathrooms",
      category: "Category",
      address: "Address",
      city: "City",
      state: "State",
      zipCode: "ZIP Code"
    },
    auth: {
      login: "Login",
      logout: "Logout",
      register: "Register",
      email: "Email",
      password: "Password",
      forgotPassword: "Forgot Password?",
      signUp: "Sign Up"
    }
  },
  es: {
    common: {
      loading: "Cargando...",
      error: "Ocurrió un error",
      success: "¡Éxito!",
      cancel: "Cancelar",
      submit: "Enviar",
      save: "Guardar",
      delete: "Eliminar",
      edit: "Editar",
      close: "Cerrar"
    }
  }
};

let currentLanguage = "en";

export function setLanguage(lang) {
  currentLanguage = lang;
}

export function t(key) {
  const keys = key.split(".");
  let value = translations[currentLanguage];

  for (const k of keys) {
    value = value?.[k];
  }

  return value || key;
}

export function getAvailableLanguages() {
  return Object.keys(translations);
}

export function addTranslations(lang, newTranslations) {
  if (!translations[lang]) {
    translations[lang] = {};
  }
  translations[lang] = { ...translations[lang], ...newTranslations };
}
