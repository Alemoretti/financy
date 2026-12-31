import { useQuery } from '@apollo/client/react'
import { Link, NavLink, Outlet } from 'react-router'
import logo from '../assets/logo.svg'
import { ME } from '../lib/operations.ts'
import { Avatar } from './avatar.tsx'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/transactions', label: 'Transações' },
  { to: '/categories', label: 'Categorias' },
]

export function AppLayout() {
  const { data } = useQuery(ME)

  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-4 md:h-17 md:grid-cols-[1fr_auto_1fr] md:px-12 md:py-0">
          <Link to="/" className="focus-ring justify-self-start rounded-sm">
            <img src={logo} alt="Financy" className="h-6" />
          </Link>
          <nav className="order-3 col-span-2 flex justify-center gap-5 md:order-none md:col-span-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className="focus-ring rounded-sm text-sm text-gray-600 hover:text-brand-base aria-[current=page]:font-semibold aria-[current=page]:text-brand-base"
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <Link
            to="/profile"
            aria-label="Perfil"
            title="Perfil"
            className="focus-ring justify-self-end rounded-full"
          >
            <Avatar name={data?.me.name ?? ''} />
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-[1280px] px-4 py-8 md:p-12">
        <Outlet />
      </main>
    </>
  )
}
