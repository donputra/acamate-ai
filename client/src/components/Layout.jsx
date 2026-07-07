import Sidebar from './Sidebar.jsx';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen text-slate-50">
      <Sidebar />
      <main className="px-4 py-20 sm:px-6 lg:ml-72 lg:px-8 lg:py-6">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
