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
      <div className="grid w-full grid-cols-1 gap-3 px-4 py-4 sm:grid-cols-2 sm:px-8 md:grid-cols-3 md:px-14">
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
    <div className="flex min-w-0 items-center gap-4 rounded-lg bg-white px-4 py-3">
      <div className="w-12 h-12 rounded-full bg-dark flex items-center justify-center">
        {icon}
      </div>
      <div>{children}</div>
    </div>
  );
}
