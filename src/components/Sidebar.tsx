import { Button } from "../components/ui/button"
import { LayoutDashboard } from 'lucide-react'

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r bg-white px-6 py-4 md:flex">
      <nav className="flex flex-col gap-4">
        <Button variant="ghost" className="justify-start">
          <LayoutDashboard className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
      </nav>
    </aside>
  )
}

export default Sidebar