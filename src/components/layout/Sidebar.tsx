export default function Sidebar() {
  return (
    <aside className="h-screen w-64 bg-gray-900 text-white fixed">
      <div className="p-4 text-xl font-bold">CRM</div>
      <nav className="flex flex-col gap-2 p-4">
        <a className="hover:bg-gray-700 p-2 rounded">Dashboard</a>
        <a className="hover:bg-gray-700 p-2 rounded">Clientes</a>
        <a className="hover:bg-gray-700 p-2 rounded">Oportunidades</a>
      </nav>
    </aside>
  );
}