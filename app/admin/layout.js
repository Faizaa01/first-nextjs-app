import AdminFotter from "../components/AdminFotter";
import AdminNav from "../components/AdminNav";


export const metadata = {
  title: "Admin",
  description: "This is the admin dashboard for the application. Only authorized users can access this page.",
};

export default function AdminLayout({ children }) {
  return (
    <div>
      <AdminNav />
        <main className="min-h-[80vh]">
            {children}
        </main>
      <AdminFotter/>
    </div>
  );
}
