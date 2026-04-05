export const validateField = (value, rules) => {
  if (!rules) return null;

  if (rules.required && !value) {
    return "Required";
  }

  return null;
};
