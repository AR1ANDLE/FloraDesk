const REGEX_DATA = {
  name: /^[\p{L}][\p{L}\s'’-]{1,59}$/u,
  scientificName: /^[A-Z][a-z]+(?: [a-z]+(?:-[a-z]+)?){1,2}$/,
  category:
    /^(?:Aromatique|Plante d['’]intérieur|Arbre fruitier|Succulente|Plante ornementale)$/,
  exposition: /^(?:Plein soleil|Mi-ombre|Lumière indirecte|Ombre)$/,
  watering: /^(?:Faible|Modéré|Fréquent)$/,
  quantity: /^\d+$/,
  price: /^\d+(?:\.\d{1,2})?$/,
  image: /^https?:\/\/[^\s"]+$/,
};

export function validateFields(e = null) {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") {
    const valid = REGEX_DATA[e.target.name].test(e.target.value);
    e.target.classList.toggle("!border-red-500", !valid);
    e.target.classList.toggle("!border-green-500", valid);
  }
}
