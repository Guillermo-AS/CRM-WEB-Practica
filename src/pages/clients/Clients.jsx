import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import ClientsTable from "../../components/clients/ClientsTable";
import { mockClients } from "../../utils/mockClients";

export default function Clients() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Clientes</h1>
        <Button>Nuevo Cliente</Button>
      </div>

      <Card>
        <div className="mb-4">
          <Input placeholder="Buscar cliente..." />
        </div>
        <ClientsTable clients={mockClients} />
      </Card>
    </div>
  );
}
