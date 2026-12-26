/** `required` alone accepts a value made of spaces. */
export function rejectBlank({
  currentTarget: control,
}: {
  currentTarget: HTMLInputElement | HTMLTextAreaElement;
}) {
  control.setCustomValidity(control.value && !control.value.trim() ? "blank" : "");
}
