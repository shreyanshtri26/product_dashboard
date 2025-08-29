import Header from './Header'
import Sidebar from './Sidebar'
import ProductTable from './ProductTable'

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="flex flex-1 flex-col md:pl-64">
        <Header />
        <main className="flex-1 p-6">
          <ProductTable />
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout