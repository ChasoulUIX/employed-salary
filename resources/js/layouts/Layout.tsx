import { Link, router, usePage } from '@inertiajs/react';
import { type PropsWithChildren, useState } from 'react';
import { LayoutDashboard, Users, DollarSign, Calendar, LogOut, Menu, X, Wallet, Bell, Search, Sparkles } from 'lucide-react';
import { route } from '@/lib/route';

type LayoutProps = PropsWithChildren<{
    title?: string;
}>;

export default function Layout({ children, title }: LayoutProps) {
    const { auth, flash } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: route('dashboard'), icon: LayoutDashboard, path: '/', gradient: 'from-violet-500 to-purple-500' },
        { name: 'Employees', href: route('employees.index'), icon: Users, path: '/employees', gradient: 'from-blue-500 to-cyan-500' },
        { name: 'Salaries', href: route('salaries.index'), icon: DollarSign, path: '/salaries', gradient: 'from-emerald-500 to-teal-500' },
        { name: 'Leaves', href: route('leaves.index'), icon: Calendar, path: '/leaves', gradient: 'from-orange-500 to-pink-500' },
    ];

    const handleLogout = () => {
        router.post(route('logout'));
    };

    if (!auth?.user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/20">
            {/* Animated background blobs */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-violet-300/20 to-purple-300/20 blur-3xl animate-float" />
                <div className="absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-gradient-to-br from-pink-300/20 to-rose-300/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                <div className="absolute -bottom-40 right-1/3 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-300/20 to-blue-300/20 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
            </div>

            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-md lg:hidden animate-fade-in-up"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 w-56 transform glass-sidebar transition-all duration-500 ease-out lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
                }`}
            >
                {/* Logo */}
                <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 shadow-2xl animate-glow-pulse">
                                <Wallet className="h-5 w-5 text-white" />
                            </div>
                            <div className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 border-2 border-mirage animate-pulse" />
                        </div>
                        <div>
                            <h1 className="text-sm font-bold bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                                PayrollPro
                            </h1>
                            <p className="text-[10px] text-purple-300/80 font-medium">Next-Gen Payroll</p>
                        </div>
                    </div>
                    <button
                        className="lg:hidden rounded-lg p-1.5 text-white/70 hover:bg-white/10 hover:text-white transition-all"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-6 px-3 space-y-1.5">
                    {navigation.map((item) => {
                        const Icon = item.icon;
                        const currentPath = window.location.pathname;
                        const isActive =
                            item.path === '/'
                                ? currentPath === '/'
                                : currentPath.startsWith(item.path);

                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`group relative flex items-center rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 overflow-hidden ${
                                    isActive
                                        ? 'bg-gradient-to-r from-violet-500/20 via-purple-500/20 to-pink-500/20 text-white shadow-lg border border-white/10'
                                        : 'text-purple-100/80 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                {/* Active indicator bar */}
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-violet-400 to-pink-400 rounded-r-full" />
                                )}

                                <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${
                                    isActive
                                        ? `bg-gradient-to-br ${item.gradient} shadow-lg`
                                        : 'bg-white/5 group-hover:bg-white/10 group-hover:scale-110'
                                }`}>
                                    <Icon className="h-4 w-4" />
                                </div>
                                <span className="ml-2.5 flex-1">{item.name}</span>
                                {isActive && (
                                    <Sparkles className="h-4 w-4 text-pink-400 animate-pulse" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Card */}
                <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="rounded-xl bg-gradient-to-br from-violet-500/10 via-purple-500/10 to-pink-500/10 border border-white/10 p-3 backdrop-blur-xl relative overflow-hidden">
                        {/* Decorative gradient orb */}
                        <div className="absolute -top-6 -right-6 h-16 w-16 rounded-full bg-gradient-to-br from-violet-500/20 to-pink-500/20 blur-2xl" />

                        <div className="relative flex items-center gap-2 mb-3">
                            <div className="relative">
                                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 text-xs font-bold text-white shadow-xl">
                                    {auth.user.name.charAt(0).toUpperCase()}
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-mirage animate-pulse" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-bold text-white truncate">{auth.user.name}</p>
                                <p className="text-xs text-purple-200/70 truncate">{auth.user.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="relative flex w-full items-center justify-center gap-2 rounded-lg bg-white/5 px-2.5 py-2 text-xs font-semibold text-purple-100 hover:bg-white/10 hover:text-white transition-all border border-white/5 hover:border-white/20 group"
                        >
                            <LogOut className="h-3.5 w-3.5 group-hover:rotate-12 transition-transform" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-56 relative">
                {/* Top bar */}
                <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200/50 bg-white/70 backdrop-blur-xl px-3 shadow-sm sm:px-4 lg:px-6">
                    <div className="flex items-center gap-3 flex-1">
                        <button
                            className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 transition-all"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                        {title && (
                            <div>
                                <h2 className="text-xl font-bold bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
                                    {title}
                                </h2>
                                <p className="text-xs text-slate-500 font-medium mt-0.5">
                                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center gap-2">
                        <button className="relative p-2 rounded-lg bg-slate-100/80 hover:bg-slate-200/80 text-slate-600 transition-all hover:scale-105">
                            <Search className="h-4 w-4" />
                        </button>
                        <button className="relative p-2 rounded-lg bg-slate-100/80 hover:bg-slate-200/80 text-slate-600 transition-all hover:scale-105">
                            <Bell className="h-4 w-4" />
                            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-pink-500 animate-pulse" />
                        </button>
                    </div>
                </div>

                {/* Flash messages */}
                {flash?.success && (
                    <div className="mx-3 mt-3 sm:mx-4 lg:mx-6 animate-slide-in-right">
                        <div className="rounded-xl bg-gradient-to-r from-emerald-50 via-green-50 to-teal-50 border border-emerald-200/50 p-3 shadow-lg backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 shadow-lg">
                                    <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-xs font-semibold text-emerald-900">{flash.success}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Page content */}
                <main className="p-3 sm:p-4 lg:p-5">
                    <div className="animate-fade-in-up">{children}</div>
                </main>
            </div>
        </div>
    );
}
