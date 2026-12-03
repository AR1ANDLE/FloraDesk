import { Sprout, Box, FileDatabase } from "lucide-react";

export default function Seperator({ plants = [], loading }) {
  if (loading) return <h1>Loading...</h1>;

  const totalQuantity = plants?.reduce(
    (acc, plant) => acc + plant?.quantity,
    0,
  );

  const totalValue = plants?.reduce(
    (acc, plant) => acc + plant?.quantity * plant?.price,
    0,
  );
  return (
    !loading && (
      <div className="w-full h-30 px-14 flex items-center justify-evenly gap-2">
        <Card icon={<Sprout className="icon" />}>
          <h3 className="text-gray font-title text-md">Reference Total</h3>
          <p className="text-2xl font-title font-bold">{plants.length}</p>
        </Card>

        <Card icon={<Box className="icon" />}>
          <h3 className="text-gray font-title text-md">Quantité en stock</h3>
          <p className="text-2xl font-title font-bold">
            {totalQuantity.toLocaleString("fr-FR")}
          </p>
        </Card>

        <Card icon={<FileDatabase className="icon" />}>
          <h3 className="text-gray font-title text-md">Valeur totale</h3>
          <p className="text-2xl font-title font-bold">
            {totalValue.toLocaleString("fr-FR")} DH
          </p>
        </Card>
      </div>
    )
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
