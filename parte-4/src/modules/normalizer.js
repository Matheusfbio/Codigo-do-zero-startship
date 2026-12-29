export function normalizeEmail(email) {
  const handleEmail = email.trim().toLowerCase()
  return handleEmail

}

export function normalizeProduct(product) {
  const handleProduct = product.trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return handleProduct

}

export function normalizeValue(value) {
  if (!value || typeof value !== "string") return null


  const handleValue = value.replace("R$", "").trim()

  if (!handleValue) return null
  
  const seperatorUnid = handleValue
    .replace(/\./g, "")
    .replace(/,/g, ".");

  const convertNumber = Number(seperatorUnid)
  //Validate if the number is finite
  if (!Number.isFinite(convertNumber)) return null

  return convertNumber
}

console.log(normalizeEmail("Matheusfabiors@gmail.com"));
console.log(normalizeProduct("CURSO AVANÇADO"));
console.log(normalizeProduct(" curso avançado"));
console.log(normalizeValue("R$ 1.491,50"));
