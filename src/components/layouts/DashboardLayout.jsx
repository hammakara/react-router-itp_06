import { NavLink, Outlet } from 'react-router-dom'

const menuItem = [
  {
    name: "Categories",
    path: "/dashboard/categories",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    name: "Products",
    path: "/dashboard/products",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
  {
    name: "Sale",
    path: "/dashboard/sales",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
  },
  {
    name: "Users",
    path: "/dashboard/users",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
  {
    name: "Settings",
    path: "/dashboard/settings",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </svg>
    ),
  },
]

const stats = [
  {
    label: "Categories",
    value: "12",
    trend: "+2 this week",
    delay: "0ms",
    chip: "from-sky-500 to-blue-600",
    glow: "shadow-sky-500/30",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    label: "Products",
    value: "148",
    trend: "+12 this week",
    delay: "80ms",
    chip: "from-violet-500 to-purple-600",
    glow: "shadow-violet-500/30",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
      </svg>
    ),
  },
  {
    label: "Sales",
    value: "1,024",
    trend: "+8.2% this month",
    delay: "160ms",
    chip: "from-emerald-500 to-teal-600",
    glow: "shadow-emerald-500/30",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
      </svg>
    ),
  },
  {
    label: "Users",
    value: "36",
    trend: "+4 new today",
    delay: "240ms",
    chip: "from-amber-500 to-orange-600",
    glow: "shadow-amber-500/30",
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
  },
]

const activity = [
  { name: "New order #1042", time: "2 min ago", tone: "bg-emerald-400" },
  { name: "Product restocked", time: "18 min ago", tone: "bg-sky-400" },
  { name: "New user registered", time: "1 hr ago", tone: "bg-violet-400" },
  { name: "Sale completed", time: "3 hrs ago", tone: "bg-amber-400" },
]

export default function DashboardLayout() {
  return (
    <div className='flex min-h-screen bg-slate-100 text-slate-800 antialiased'>
      {/* sidebar */}
      <aside className='sticky top-0 flex h-screen w-72 flex-col overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-300'>
        {/* ambient glow */}
        <div className='pointer-events-none absolute -top-24 -left-16 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl' />
        <div className='pointer-events-none absolute -bottom-24 -right-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl' />

        {/* logo */}
        <div className='relative flex items-center gap-3 border-b border-white/5 px-6 py-6'>
          <div className='flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-indigo-500/40 transition-transform duration-300 hover:rotate-6 hover:scale-105'>
            P
          </div>
          <div>
            <h1 className='text-lg font-bold leading-none tracking-tight text-white'>POS</h1>
            <p className='mt-1 text-xs text-slate-500'>Admin dashboard</p>
          </div>
        </div>

        {/* menus */}
        <nav className='relative flex-1 space-y-1 overflow-y-auto px-4 py-6'>
          <p className='mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500'>
            Menu
          </p>
          {menuItem.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium outline-none transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-sky-400/60
                ${isActive
                  ? "bg-white/10 text-white shadow-[0_8px_30px_-8px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
                  : "text-slate-400 hover:translate-x-1 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <span className='absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 scale-50 rounded-full bg-gradient-to-b from-sky-400 to-indigo-500 opacity-0 transition-all duration-300 group-aria-[current=page]:scale-100 group-aria-[current=page]:opacity-100' />
              <span className='text-slate-500 transition-colors duration-300 group-hover:text-sky-300 group-aria-[current=page]:text-sky-300'>
                {item.icon}
              </span>
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* footer */}
        <div className='relative border-t border-white/5 p-4'>
          <div className='group flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 ring-1 ring-white/5 transition-colors duration-300 hover:bg-white/10'>
            <div className='flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 text-sm font-semibold text-white ring-2 ring-white/10'>
              A
            </div>
            <div className='min-w-0'>
              <p className='truncate text-sm font-medium text-white'>Admin User</p>
              <p className='truncate text-xs text-slate-500'>admin@pos.com</p>
            </div>
            <span className='ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' />
          </div>
        </div>
      </aside>
      {/* main */}
      <div className='flex min-w-0 flex-1 flex-col'>
        {/* topbar */}
        <header className='sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200/70 bg-white/70 px-6 py-4 backdrop-blur-xl lg:px-10'>
          <div className='animate-fade-in'>
            <h2 className='text-lg font-semibold tracking-tight text-slate-800'>Dashboard</h2>
            <p className='text-xs text-slate-500'>Welcome back, here is an overview</p>
          </div>
          <div className='flex items-center gap-3'>
            <div className='group hidden items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3.5 py-2.5 text-sm text-slate-400 transition-all duration-300 focus-within:border-sky-300 focus-within:ring-4 focus-within:ring-sky-100 sm:flex'>
              <svg className='h-4 w-4 transition-colors duration-300 group-focus-within:text-sky-500' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth='2'>
                <path strokeLinecap='round' strokeLinejoin='round' d='m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z' />
              </svg>
              <input
                type='text'
                placeholder='Search...'
                className='w-40 bg-transparent text-slate-700 outline-none placeholder:text-slate-400'
              />
            </div>
            <button className='relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-sky-600 hover:shadow-md'>
              <svg className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth='1.8'>
                <path strokeLinecap='round' strokeLinejoin='round' d='M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0' />
              </svg>
              <span className='absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white'>
                <span className='absolute inset-0 animate-ping rounded-full bg-rose-400' />
              </span>
            </button>
            <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-600 text-sm font-semibold text-white ring-2 ring-white transition-transform duration-300 hover:scale-105'>
              A
            </div>
          </div>
        </header>
        {/* content */}
        <main className='flex-1 space-y-6 p-6 lg:p-10'>
          {/* hero */}
          <Outlet />
        </main>
      </div>
    </div>
  )
}
