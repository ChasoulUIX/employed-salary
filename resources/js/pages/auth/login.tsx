import { Head, useForm, usePage } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';
import type { PageProps } from '@/types';
import { Wallet, Mail, Lock, ArrowRight, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react';

export default function Login() {
    const { errors } = usePage<PageProps>().props;
    const [submitError, setSubmitError] = useState<string | null>(null);

    const { data, setData, post, processing } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        setSubmitError(null);

        try {
            const url = (window as any).route?.('login') ?? '/login';
            post(url, {
                onError: (errs) => {
                    console.error('Login errors:', errs);
                },
            });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Unknown error occurred';
            setSubmitError(message);
        }
    };

    return (
        <>
            <Head title="Login" />
            <div className="relative flex min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-violet-600/30 to-purple-600/30 blur-3xl animate-float" />
                    <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-pink-600/30 to-rose-600/30 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/3 left-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-cyan-600/20 to-blue-600/20 blur-3xl animate-float" style={{ animationDelay: '4s' }} />

                    {/* Grid pattern overlay */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

                    {/* Floating particles */}
                    <div className="absolute top-20 left-20 h-2 w-2 rounded-full bg-violet-400 animate-float opacity-60" />
                    <div className="absolute top-40 right-32 h-3 w-3 rounded-full bg-pink-400 animate-float opacity-40" style={{ animationDelay: '1s' }} />
                    <div className="absolute bottom-32 left-40 h-2 w-2 rounded-full bg-cyan-400 animate-float opacity-50" style={{ animationDelay: '2s' }} />
                    <div className="absolute bottom-40 right-20 h-3 w-3 rounded-full bg-purple-400 animate-float opacity-60" style={{ animationDelay: '3s' }} />
                </div>

                {/* Left side - Branding */}
                <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12">
                    <div className="relative z-10 max-w-lg animate-fade-in-up">
                        {/* Logo */}
                        <div className="mb-8">
                            <div className="relative inline-flex">
                                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 shadow-2xl animate-glow-pulse">
                                    <Wallet className="h-11 w-11 text-white" />
                                </div>
                                <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg animate-bounce-subtle">
                                    <Sparkles className="h-4 w-4 text-white" />
                                </div>
                            </div>
                        </div>

                        <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
                            PayrollPro
                        </h1>
                        <p className="text-xl text-purple-200/90 mb-12 leading-relaxed">
                            Next-generation payroll management system. Streamline your HR operations with cutting-edge technology.
                        </p>

                        {/* Feature cards */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover-lift">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 shadow-lg">
                                    <Zap className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Lightning Fast</h3>
                                    <p className="text-purple-200/70 text-sm">Process payroll in minutes, not hours</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover-lift">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 shadow-lg">
                                    <Shield className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Secure & Compliant</h3>
                                    <p className="text-purple-200/70 text-sm">Enterprise-grade security for your data</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all hover-lift">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg">
                                    <TrendingUp className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold mb-1">Smart Analytics</h3>
                                    <p className="text-purple-200/70 text-sm">Real-time insights and reporting</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side - Login form */}
                <div className="flex w-full lg:w-1/2 items-center justify-center p-6 lg:p-12 relative">
                    <div className="relative w-full max-w-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        {/* Mobile logo */}
                        <div className="lg:hidden mb-8 text-center">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-500 shadow-2xl animate-glow-pulse mb-4">
                                <Wallet className="h-9 w-9 text-white" />
                            </div>
                            <h1 className="text-4xl font-black bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-2">
                                PayrollPro
                            </h1>
                        </div>

                        {/* Login Card */}
                        <div className="glass-card rounded-3xl p-8 lg:p-10 shadow-2xl relative overflow-hidden">
                            {/* Decorative gradient line */}
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500" />

                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back</h2>
                                <p className="text-slate-600">Sign in to your account to continue</p>
                            </div>

                            {/* Error Notifications */}
                            {submitError && (
                                <div className="mb-6 rounded-2xl bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/50 p-4 animate-fade-in-scale">
                                    <p className="text-sm text-red-700 font-medium">{submitError}</p>
                                </div>
                            )}

                            {Object.keys(errors).length > 0 && (
                                <div className="mb-6 rounded-2xl bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/50 p-4 animate-fade-in-scale">
                                    {Object.entries(errors).map(([key, msg]) => (
                                        <p key={key} className="text-sm text-red-700 font-medium">{msg}</p>
                                    ))}
                                </div>
                            )}

                            <form onSubmit={submit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="email" className="block text-sm font-bold text-slate-700">
                                        Email Address
                                    </label>
                                    <div className="relative group">
                                        <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
                                        <input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="block w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 px-12 py-4 text-slate-900 placeholder-slate-400 transition-all focus:border-violet-500 focus:bg-white"
                                            placeholder="admin@admin.com"
                                            required
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                                        Password
                                    </label>
                                    <div className="relative group">
                                        <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 group-focus-within:text-violet-500 transition-colors" />
                                        <input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="block w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 px-12 py-4 text-slate-900 placeholder-slate-400 transition-all focus:border-violet-500 focus:bg-white"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={data.remember}
                                            onChange={(e) => setData('remember', e.target.checked)}
                                            className="h-5 w-5 rounded-lg border-slate-300 text-violet-600 focus:ring-violet-500 transition-all"
                                        />
                                        <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900 transition-colors">Remember me</span>
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-violet-500/40 transition-all hover:shadow-violet-500/60 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-2">
                                        {processing ? 'Signing in...' : 'Sign In'}
                                        {!processing && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
                                    </span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-violet-600 opacity-0 transition-opacity group-hover:opacity-100" />
                                </button>
                            </form>

                            <div className="mt-8 rounded-2xl bg-gradient-to-r from-violet-50 via-purple-50 to-pink-50 border border-violet-200/50 p-5">
                                <p className="text-xs font-bold text-violet-900 mb-2 flex items-center gap-1.5">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Demo Credentials
                                </p>
                                <div className="text-xs text-violet-700 space-y-1">
                                    <p><span className="font-bold">Email:</span> admin@admin.com</p>
                                    <p><span className="font-bold">Password:</span> password</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
