// By default an error only disappears when the field loses focus. The form then
// moves up just as the submit button is pressed, and the click misses it. This
// checks an invalid field again while the user is still typing.
export function refreshFieldError(event) {
  const field = event.currentTarget;
  if (field.getAttribute("aria-invalid") !== "true") return;
  // Waits for React to store the new value before it is checked.
  setTimeout(() => field.dispatchEvent(new Event("change", { bubbles: true })));
}
