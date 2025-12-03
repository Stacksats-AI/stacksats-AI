
export const clerkAppearance = {
  variables: {
    colorPrimary: "#FF9400",
    colorBackground: "#002b4e",
    colorText: "#ffffff",
    colorInputBackground: "#ffffff",
    colorInputText: "#002b4e",
    fontFamily: "var(--font-poppins), system-ui, sans-serif",
    borderRadius: "0.5rem"
  },
  elements: {
    formButtonPrimary: {
      backgroundColor: "#FF9400",
      color: "#ffffff",
      "&:hover": {
        backgroundColor: "#e68400"
      }
    },
    card: {
      backgroundColor: "#002b4e",
      boxShadow: "0 10px 40px rgba(0,0,0,0.3)"
    },
    headerTitle: {
      color: "#ffffff"
    },
    headerSubtitle: {
      color: "rgba(255,255,255,0.7)"
    },
    socialButtonsBlockButton: {
      backgroundColor: "#ffffff",
      color: "#002b4e",
      "&:hover": {
        backgroundColor: "#f0f0f0"
      }
    },
    formFieldLabel: {
      color: "#ffffff"
    },
    identityPreviewText: {
      color: "#ffffff"
    },
    formFieldInput: {
      backgroundColor: "#ffffff",
      color: "#002b4e"
    }
  }
};

export const clerkOptions = {

  appearance: clerkAppearance,

  telemetry: false,

  isSatellite: false
};