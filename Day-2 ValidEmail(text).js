function isValidEmail(text) {
  return text.includes("@") && text.includes(".");
}

console.log(isValidEmail("lavanya@gmail.com"));