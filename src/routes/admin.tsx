import { createFileRoute, redirect, Outlet } from '@tanstack/react-router'
import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { supabase } from '@/lib/supabase'

export const Route = createFileRoute('/admin')({
  beforeLoad: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) throw redirect({ to: '/login' })
    } catch (err) {
      // Redirect to login on any auth error (including unconfigured Supabase)
      if (err && typeof err === 'object' && 'to' in err) throw err
      throw redirect({ to: '/login' })
    }
  },
  component: AdminLayout,
})

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <AdminSidebar />
      <main className="flex-1 ml-64 min-h-screen">
        <Outlet />
      </main>
    </div>
  )
}
