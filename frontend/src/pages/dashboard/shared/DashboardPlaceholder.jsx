
import DashboardSidebar from "../../../components/dashboard/DashboardSidebar";

export default function DashboardPlaceholder({ title, user, onLogout }) {
  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_4%_62%,#ffe5c7,transparent_38%),radial-gradient(ellipse_at_96%_27%,#dce1ff,transparent_40%),linear-gradient(#eeece5,#faf9f5)] p-3 text-slate-900 sm:p-5">
      <DashboardSidebar
        user={user}
        onLogout={onLogout}
      />
      <section className="min-h-[calc(100dvh-24px)] p-5 sm:min-h-[calc(100dvh-40px)] md:p-8 lg:ml-64">

        <h1 className="text-3xl font-bold tracking-tight">
          Hello {title}
        </h1>

      </section>
    </main>
  );
}
