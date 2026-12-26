const SUPABASE_URL = "https://smkfqlbbpwmjgkskdljx.supabase.co";
const SUPABASE_KEY = "sb_publishable_nQ_T4mawexkEF8aHvT4JUg_qtSue9tY";

const APP_PAGE = "aureon.html";

// Initialize Supabase
const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

// Get Google button
const googleButton = document.getElementById("googleButton");

// Display error messages
function showMessage(message) {
  let messageElement = document.getElementById("googleMessage");

  if (!messageElement) {
    messageElement = document.createElement("p");

    messageElement.id = "googleMessage";
    messageElement.style.color = "#f5d76e";
    messageElement.style.textAlign = "center";
    messageElement.style.marginTop = "15px";
    messageElement.style.fontSize = "0.85rem";

    googleButton.insertAdjacentElement(
      "afterend",
      messageElement
    );
  }

  messageElement.textContent = message;
}

// Google Sign In
googleButton.addEventListener("click", async () => {

  googleButton.disabled = true;

  googleButton.querySelector("span").textContent =
    "CONNECTING...";

  showMessage("");

  try {

    const redirectURL = new URL(
      APP_PAGE,
      window.location.href
    ).href;

    const { error } =
      await supabaseClient.auth.signInWithOAuth({

        provider: "google",

        options: {
          redirectTo: redirectURL
        }

      });

    if (error) {
      throw error;
    }

  } catch (error) {

    console.error("Google Sign In Error:", error);

    showMessage(error.message);

    googleButton.disabled = false;

    googleButton.querySelector("span").textContent =
      "Continue with Google";

  }

});