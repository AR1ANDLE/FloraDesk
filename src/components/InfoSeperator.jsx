import { Sprout, Box, FileDatabase } from "lucide-react";

export default function Seperator() {
  return (
    <div className="w-full h-30 px-14 flex items-center justify-evenly gap-2">
      <Card icon={<Sprout className="icon"></Sprout>}>
        <h3 className="text-gray font-title text-md">Reference Total</h3>
        <p className="text-2xl font-title font-bold">24</p>
      </Card>
      <Card icon={<Box className="icon" />}>
        <h3 className="text-gray font-title text-md">Quantite en stock</h3>
        <p className="text-2xl font-title font-bold">1 250</p>
      </Card>
      <Card icon={<FileDatabase className="icon" />}>
        <h3 className="text-gray font-title text-md">Valeur total</h3>
        <p className="text-2xl font-title font-bold">18 570 DH</p>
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
      <div className="">{children}</div>
    </div>
  );
}
