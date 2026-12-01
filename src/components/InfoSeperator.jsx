import { Sprout, Box, FileDatabase } from "lucide-react";
import usePlants from "../services/fetch";

export default function Seperator() {
  const { plants } = usePlants();

  let totalQuantity = 0;
  let totalValue = 0;

  for (let i = 0; i < plants.length; i++) {
    totalQuantity = totalQuantity + plants[i].quantity;
    totalValue = totalValue + plants[i].quantity * plants[i].price;
  }

  return (
    <div className="w-full h-30 px-14 flex items-center justify-evenly gap-2">
      <Card icon={<Sprout className="icon" />}>
        <h3 className="text-gray font-title text-md">Reference Total</h3>
        <p className="text-2xl font-title font-bold">{plants.length}</p>
      </Card>
      <Card icon={<Box className="icon" />}>
        <h3 className="text-gray font-title text-md">Quantite en stock</h3>
        <p className="text-2xl font-title font-bold">
          {totalQuantity.toLocaleString("fr-FR")}
        </p>
      </Card>
      <Card icon={<FileDatabase className="icon" />}>
        <h3 className="text-gray font-title text-md">Valeur total</h3>
        <p className="text-2xl font-title font-bold">
          {totalValue.toLocaleString("fr-FR")} DH
        </p>
      </Card>
    </div>
  );
}

function Card({ icon, children }) {
  return (
    <div className="w-md bg-white h-9/12 rounded-lg flex items-center gap-4 px-4">
      <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center">
        {icon}
      </div>
      <div>{children}</div>
    </div>
  );
}
