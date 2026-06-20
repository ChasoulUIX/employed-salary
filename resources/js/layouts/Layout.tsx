import { Link, router, usePage } from '@inertiajs/react';
import { type PropsWithChildren, useState } from 'react';
import { LayoutDashboard, Users, DollarSign, Calendar, LogOut, Menu, X, Wallet } from 'lucide-react';
import { route } from '@/lib/route';

type LayoutProps = PropsWithChildren<{
    title?: string;
}>;

export default function Layout({ children, title }: LayoutProps) {
    const { auth, flash } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const navigation = [
        { name: 'Dashboard', href: route('dashboard'), icon: LayoutDashboard, path: '/' },
        { name: 'Employees', href: route('employees.index'), icon: Users, path: '/employees' },
        { name: 'Salaries', href: route('salaries.index'), icon: DollarSign, path: '/salaries' },
        { name: 'Leaves', href: route('leaves.index'), icon: Calendar, path: '/leaves' },
    ];

    const handleLogout = () => {
        router.post(route('logout'));
    };

    if (!auth?.user) {
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Mobile sidebar backdrop */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden animate-fade-in-up"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-mirage transition-all duration-300 ease-out lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
                }`}
            >
                {/* Logo */}
                <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
                            <Wallet className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white">PayrollPro</h1>
                            <p className="text-xs text-indigo-200">Management System</p>
                        </div>
                    </div>
                    <button
                        className="lg:hidden rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="mt-8 px-4 space-y-1">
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
                                className={`group flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                    isActive
                                        ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white shadow-lg shadow-indigo-500/20 border border-indigo-400/30'
                                        : 'text-indigo-100 hover:bg-white/5 hover:text-white'
                                }`}
                            >
                                <div className={`flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-200 ${
                                    isActive ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-white/5 group-hover:bg-white/10'
                                }`}>
                                    <Icon className="h-5 w-5" />
                                </div>
                                <span className="ml-3">{item.name}</span>
                                {isActive && (
                                    <div className="ml-auto h-2 w-2 rounded-full bg-indigo-400 animate-pulse" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Card */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10 p-4 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow-lg">
                                {auth.user.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-white truncate">{auth.user.name}</p>
                                <p className="text-xs text-indigo-200 truncate">{auth.user.email}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center justify-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm font-medium text-indigo-100 hover:bg-white/10 hover:text-white transition-all"
                        >
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Top bar */}
                <div className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/60 bg-white/80 backdrop-blur-xl px-3 shadow-sm sm:px-4 lg:px-5">
                    <div className="flex items-center gap-4">
                        <button
                            className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        {title && (
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
                                <p className="text-sm text-slate-500">
                                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Flash messages */}
                {flash?.success && (
                    <div className="mx-3 mt-3 sm:mx-4 lg:mx-5 animate-slide-in-right">
                        <div className="rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 p-4 shadow-sm">
                            <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10">
                                    <svg className="h-5 w-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <p className="text-sm font-medium text-emerald-800">{flash.success}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Page content */}
                <main className="p-3 sm:p-4 lg:p-5">
                    <div>{children}</div>
                </main>
            </div>
        </div>
    );
}
