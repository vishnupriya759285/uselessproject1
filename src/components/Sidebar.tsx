import { LayoutDashboard, Plus, Package } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  currentPage: 'dashboard' | 'add-product';
  onNavigate: (page: 'dashboard' | 'add-product') => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <div className="w-64 min-h-screen bg-slate-900 text-white p-6 flex flex-col">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Package className="w-8 h-8 text-blue-400" />
          <h1 className="text-xl">E-Store Admin</h1>
        </div>
        <p className="text-slate-400 text-sm">Product Management</p>
      </div>

      <nav className="flex flex-col gap-2">
        <Button
          variant={currentPage === 'dashboard' ? 'secondary' : 'ghost'}
          className={`justify-start ${
            currentPage === 'dashboard'
              ? 'bg-slate-800 text-white hover:bg-slate-700'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
          onClick={() => onNavigate('dashboard')}
        >
          <LayoutDashboard className="w-4 h-4 mr-2" />
          Dashboard
        </Button>
        <Button
          variant={currentPage === 'add-product' ? 'secondary' : 'ghost'}
          className={`justify-start ${
            currentPage === 'add-product'
              ? 'bg-slate-800 text-white hover:bg-slate-700'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
          onClick={() => onNavigate('add-product')}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </nav>
    </div>
  );
}
