import Button from "../ui/Button";

type Client = {
  id: number;
  name: string;
  email: string;
  company: string;
  status: string;
};

export default function ClientsTable({ clients }: { clients: Client[] }) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="bg-gray-100 text-left">
          <th className="p-2">Nombre</th>
          <th className="p-2">Email</th>
          <th className="p-2">Empresa</th>
          <th className="p-2">Estado</th>
          <th className="p-2">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => (
          <tr key={client.id} className="border-t">
            <td className="p-2">{client.name}</td>
            <td className="p-2">{client.email}</td>
            <td className="p-2">{client.company}</td>
            <td className="p-2">{client.status}</td>
            <td className="p-2 flex gap-2">
              <Button variant="secondary">Editar</Button>
              <Button variant="danger">Eliminar</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
