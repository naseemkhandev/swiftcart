"use client";

import { useEffect } from "react";

export default function ClerkAutofill() {
  useEffect(() => {
    // Demo credentials
    const demoEmail = "noconon813@asurad.com";
    const demoPassword = "noconon813@";

    // Function to set input value in a React-friendly way
    const setReactInputValue = (input, value) => {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      ).set;
      nativeInputValueSetter.call(input, value);

      // Trigger all necessary events
      const events = ["input", "change", "blur"];
      events.forEach((eventType) => {
        input.dispatchEvent(new Event(eventType, { bubbles: true }));
      });
    };

    // Function to autofill Clerk sign-in form
    const autofillClerkForm = () => {
      // Wait for Clerk modal to be present in DOM
      const checkForClerkModal = setInterval(() => {
        // Try to find Clerk sign-in form elements
        // Clerk uses various selectors, prioritize emailAddress
        const emailInput =
          document.querySelector('input[name="emailAddress"]') ||
          document.querySelector('input[name="identifier"]') ||
          document.querySelector('input[type="email"]') ||
          document.querySelector('input[autocomplete="username"]') ||
          document.querySelector('input[autocomplete="email"]');

        const passwordInput =
          document.querySelector('input[name="password"]') ||
          document.querySelector('input[type="password"]') ||
          document.querySelector('input[autocomplete="current-password"]');

        // Fill email field if found
        if (emailInput && !emailInput.value) {
          setReactInputValue(emailInput, demoEmail);

          // Focus to trigger validation
          setTimeout(() => emailInput.focus(), 50);
          setTimeout(() => emailInput.blur(), 100);
        }

        // Fill password field if found
        if (passwordInput && !passwordInput.value) {
          setReactInputValue(passwordInput, demoPassword);
        }

        // Check if both fields are present and filled
        if (
          emailInput &&
          passwordInput &&
          emailInput.value &&
          passwordInput.value
        ) {
          // Add a visual indicator (optional)
          const clerkCard =
            document.querySelector("[data-clerk-component]") ||
            document.querySelector(".cl-rootBox") ||
            document.querySelector(".cl-card");

          if (clerkCard && !document.getElementById("demo-banner")) {
            const demoBanner = document.createElement("div");
            demoBanner.id = "demo-banner";
            demoBanner.style.cssText = `
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              padding: 12px 16px;
              border-radius: 8px;
              margin-bottom: 16px;
              text-align: center;
              font-size: 14px;
              font-weight: 500;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            `;
            demoBanner.innerHTML = `
              <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
                <span>🎯 Demo credentials pre-filled - Just click "Continue"!</span>
              </div>
            `;

            // Insert at the top of the Clerk card
            if (clerkCard.firstChild) {
              clerkCard.insertBefore(demoBanner, clerkCard.firstChild);
            }
          }
        }
      }, 300); // Check every 300ms

      // Stop checking after 10 seconds
      setTimeout(() => {
        clearInterval(checkForClerkModal);
      }, 10000);
    };

    // Run autofill when component mounts
    autofillClerkForm();

    // Also listen for when the sign-in modal is opened
    const observer = new MutationObserver(() => {
      autofillClerkForm();
    });

    // Observe the entire document for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return null; // This component doesn't render anything
}
