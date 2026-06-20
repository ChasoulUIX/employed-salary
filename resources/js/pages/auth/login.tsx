import { Head, useForm, usePage } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';
import type { PageProps } from '@/types';
import { Wallet, Mail, Lock, ArrowRight } from 'lucide-react';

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
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-mirage via-indigo-900 to-purple-900 px-4 py-12">
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl animate-float" />
                    <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
                    <div className="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-3xl animate-pulse" />
                </div>

                <div className="relative w-full max-w-md animate-fade-in-up">
                    {/* Logo */}
                    <div className="mb-8 text-center">
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-2xl shadow-indigo-500/50 mb-4">
                            <Wallet className="h-9 w-9 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold text-white mb-2">Welcome Back</h1>
                        <p className="text-indigo-200">Sign in to manage your payroll system</p>
                    </div>

                    {/* Login Card */}
                    <div className="glass-card rounded-3xl p-8 shadow-2xl">
                        {/* Error Notifications */}
                        {submitError && (
                            <div className="mb-6 rounded-xl bg-red-50 border border-red-200 p-4 animate-fade-in-scale">
                                <p className="text-sm text-red-700">{submitError}</p>
                            </div>
                        )}

                        {Object.keys(errors).length > 0 && (
                            <div className="mb-6 rounded-xl bg-red-50 border border-red-200 p-4 animate-fade-in-scale">
                                {Object.entries(errors).map(([key, msg]) => (
                                    <p key={key} className="text-sm text-red-700">{msg}</p>
                                ))}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-6">
                            <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-white px-12 py-3.5 text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500"
                                        placeholder="admin@admin.com"
                                        required
                                        autoFocus
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                    <input
                                        id="password"
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-white px-12 py-3.5 text-slate-900 placeholder-slate-400 transition-all focus:border-indigo-500"
                                        placeholder="••••••••"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData('remember', e.target.checked)}
                                        className="h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                    />
                                    <span className="text-sm font-medium text-slate-600">Remember me</span>
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-indigo-500/30 transition-all hover:shadow-2xl hover:shadow-indigo-500/40 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-2">
                                    {processing ? 'Signing in...' : 'Sign In'}
                                    {!processing && <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 opacity-0 transition-opacity group-hover:opacity-100" />
                            </button>
                        </form>

                        <div className="mt-8 rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4">
                            <p className="text-xs font-semibold text-indigo-900 mb-1">Demo Credentials</p>
                            <div className="text-xs text-indigo-700 space-y-0.5">
                                <p><span className="font-medium">Email:</span> admin@admin.com</p>
                                <p><span className="font-medium">Password:</span> password</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
