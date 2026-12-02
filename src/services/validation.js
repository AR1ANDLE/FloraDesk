import Swal from "sweetalert2";

const REGEX_DATA = {
  name: /^[\p{L}][\p{L}\s'’-]{1,59}$/u,
  scientificName: /^[A-Z][a-z]+(?: [a-z]+(?:-[a-z]+)?){1,2}$/,
  category:
    /^(?:Aromatique|Plante d['’]intérieur|Arbre fruitier|Succulente|Plante ornementale)$/,
  exposition: /^(?:Plein soleil|Mi-ombre|Lumière indirecte|Ombre)$/,
  watering: /^(?:Faible|Modéré|Fréquent)$/,
  quantity: /^\d+$/,
  price: /^\d+(?:\.\d{1,2})?$/,
  image: /^/,
};

const ERROR_MESSAGES = {
  name: "Lettres, espaces, apostrophes et tirets uniquement (2 caractères minimum).",
  scientificName: "Genre + espèce, ex : Monstera deliciosa.",
  category: "Choisissez une catégorie.",
  exposition: "Choisissez une exposition.",
  watering: "Choisissez un niveau d'arrosage.",
  quantity: "Entrez un nombre entier supérieur ou égal à 0.",
  price: "Entrez un prix valide, ex : 15 ou 15.50.",
  image: "Entrez une URL valide commençant par http:// ou https://.",
};

export function validateFields(e = null) {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") {
    const valid = REGEX_DATA[e.target.name].test(e.target.value);
    e.target.classList.toggle("!border-red-500", !valid);
    e.target.classList.toggle("!border-green-500", valid);
  }
}

export function validateForm(formdata) {
  for (let key in formdata) {
    if (!REGEX_DATA[key].test(formdata[key])) {
      return Swal.fire({
        icon: "error",
        title: `Invalid ${key}`,
        text: `${ERROR_MESSAGES[key]}`,
      });
    }
    console.log(`valid ; ${key}`);
  }
  return true;
}
