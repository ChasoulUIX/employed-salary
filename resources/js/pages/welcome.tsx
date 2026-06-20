import { Head, Link } from '@inertiajs/react';
import { Wallet, Users, Calendar, DollarSign, Shield, Zap, TrendingUp, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { route } from '@/lib/route';

export default function Welcome() {
    const features = [
        {
            icon: Users,
            title: 'Employee Management',
            description: 'Manage your team with comprehensive employee profiles and tracking',
            gradient: 'from-violet-500 to-purple-500',
            shadow: 'shadow-violet-500/30',
        },
        {
            icon: DollarSign,
            title: 'Salary Processing',
            description: 'Automate payroll calculations with smart deduction and bonus handling',
            gradient: 'from-emerald-500 to-teal-500',
            shadow: 'shadow-emerald-500/30',
        },
        {
            icon: Calendar,
            title: 'Leave Management',
            description: 'Track and approve leave requests with intuitive calendar views',
            gradient: 'from-amber-500 to-orange-500',
            shadow: 'shadow-amber-500/30',
        },
        {
            icon: TrendingUp,
            title: 'Analytics & Reports',
            description: 'Get insights with beautiful dashboards and comprehensive reports',
            gradient: 'from-blue-500 to-cyan-500',
            shadow: 'shadow-blue-500/30',
        },
    ];

    const benefits = [
        'Automated payroll processing',
        'Real-time employee tracking',
        'Secure data management',
        'Intuitive user interface',
        'Comprehensive reporting',
        'Mobile responsive design',
    ];

    return (
        <>
            <Head title="Welcome" />
            <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-pink-50/20 relative overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gradient-to-br from-violet-300/30 to-purple-300/30 blur-3xl animate-float" />
                    <div className="absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-gradient-to-br from-pink-300/30 to-rose-300/30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                    <div className="absolute -bottom-40 right-1/3 h-96 w-96 rounded-full bg-gradient-to-br from-cyan-300/30 to-blue-300/30 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
                </div>

                {/* Header */}
                <header className="relative z-10 px-6 py-8 lg:px-12">
                    <nav className="flex items-center justify-between max-w-7xl mx-auto">
                        <div className="flex items-center gap-3 animate-fade-in-up">
                            <div className="relative">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 shadow-2xl animate-glow-pulse">
                                    <Wallet className="h-7 w-7 text-white" />
                                </div>
                                <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
                            </div>
                            <div>
                                <h1 className="text-xl font-black bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
                                    PayrollPro
                                </h1>
                                <p className="text-xs text-slate-600 font-medium">Next-Gen Payroll</p>
                            </div>
                        </div>

                        <Link
                            href={route('login')}
                            className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50 hover:scale-105 transition-all animate-fade-in-up"
                        >
                            Login
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="relative z-10 px-6 py-12 lg:px-12 lg:py-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
                            {/* Left Content */}
                            <div className="space-y-8 animate-fade-in-up">
                                <div className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-sm font-bold text-violet-700 border-2 border-violet-200">
                                    <Sparkles className="h-4 w-4" />
                                    Modern Payroll Management
                                </div>

                                <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                                    <span className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 bg-clip-text text-transparent">
                                        Simplify Your
                                    </span>
                                    <br />
                                    <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                        Payroll Process
                                    </span>
                                </h1>

                                <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                                    The most powerful and intuitive payroll management system.
                                    Streamline HR operations, automate calculations, and empower your team.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <Link
                                        href={route('login')}
                                        className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 transition-all"
                                    >
                                        Get Started
                                        <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                    <button className="group flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-slate-700 shadow-xl border-2 border-slate-200 hover:border-violet-300 hover:shadow-2xl hover:scale-105 transition-all">
                                        Watch Demo
                                    </button>
                                </div>

                                {/* Benefits List */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                                    {benefits.map((benefit, idx) => (
                                        <div key={idx} className="flex items-center gap-2">
                                            <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                                            <span className="text-sm font-semibold text-slate-700">{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Content - Feature Card */}
                            <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                                <div className="rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 p-8 shadow-2xl shadow-violet-500/30 relative overflow-hidden">
                                    {/* Decorative elements */}
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                                    <div className="relative space-y-6">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-2xl font-bold text-white">Quick Stats</h3>
                                            <Zap className="h-6 w-6 text-white animate-pulse" />
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 mb-3">
                                                    <Users className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-3xl font-black text-white mb-1">150+</p>
                                                <p className="text-sm text-white/80 font-medium">Employees</p>
                                            </div>

                                            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 mb-3">
                                                    <DollarSign className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-3xl font-black text-white mb-1">$2.5M</p>
                                                <p className="text-sm text-white/80 font-medium">Monthly Payroll</p>
                                            </div>

                                            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 mb-3">
                                                    <Calendar className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-3xl font-black text-white mb-1">98%</p>
                                                <p className="text-sm text-white/80 font-medium">Approval Rate</p>
                                            </div>

                                            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5">
                                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 mb-3">
                                                    <Shield className="h-6 w-6 text-white" />
                                                </div>
                                                <p className="text-3xl font-black text-white mb-1">100%</p>
                                                <p className="text-sm text-white/80 font-medium">Secure</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Features Grid */}
                        <div className="mb-20">
                            <div className="text-center mb-12 animate-fade-in-up">
                                <h2 className="text-4xl font-black text-slate-900 mb-4">
                                    Everything You Need
                                </h2>
                                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                                    Powerful features designed to simplify payroll management and empower your HR team
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {features.map((feature, idx) => {
                                    const Icon = feature.icon;
                                    return (
                                        <div
                                            key={idx}
                                            className="group rounded-3xl bg-white p-6 shadow-xl border border-slate-200/50 hover:shadow-2xl hover:scale-105 transition-all animate-fade-in-up"
                                            style={{ animationDelay: `${idx * 0.1}s` }}
                                        >
                                            <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg ${feature.shadow} mb-4 group-hover:scale-110 transition-transform`}>
                                                <Icon className="h-7 w-7 text-white" />
                                            </div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                                            <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-12 shadow-2xl text-center animate-fade-in-up relative overflow-hidden">
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-600/20 to-purple-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-pink-600/20 to-rose-600/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                            <div className="relative">
                                <h2 className="text-4xl font-black text-white mb-4">
                                    Ready to Transform Your Payroll?
                                </h2>
                                <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
                                    Join thousands of companies using PayrollPro to streamline their HR operations
                                </p>
                                <Link
                                    href={route('login')}
                                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-8 py-4 text-base font-bold text-white shadow-2xl shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 transition-all"
                                >
                                    Start Now
                                    <ArrowRight className="h-5 w-5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="relative z-10 px-6 py-8 lg:px-12 border-t border-slate-200/50 bg-white/50 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <Wallet className="h-5 w-5 text-violet-600" />
                            <span className="text-sm font-bold text-slate-700">PayrollPro</span>
                        </div>
                        <p className="text-sm text-slate-600">
                            © 2026 PayrollPro. All rights reserved.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
