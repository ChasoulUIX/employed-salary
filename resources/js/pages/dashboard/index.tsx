import { Head, usePage, Link } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Stats, Leave } from '@/types';
import { Users, UserCheck, CalendarCheck, DollarSign, TrendingUp, Clock, ArrowUp, ArrowDown, Briefcase, Plus, Sparkles, Zap } from 'lucide-react';
import { route } from '@/lib/route';

type DashboardProps = {
    stats: Stats;
    department_counts: { department: string; total: number }[];
    monthly_salary_trend: { period: string; total: number }[];
    recent_leaves: Leave[];
};

export default function Dashboard() {
    const { stats, department_counts, monthly_salary_trend, recent_leaves } =
        usePage<PageProps<DashboardProps>>().props;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const maxDeptValue = Math.max(...department_counts.map(d => d.total));

    const leaveStatusColors = {
        approved: 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20',
        pending: 'bg-amber-500/10 text-amber-700 border-amber-500/20',
        rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
    };

    return (
        <Layout title="Dashboard">
            <Head title="Dashboard" />

            {/* Quick Actions */}
            <div className="mb-4 flex flex-wrap gap-2 animate-fade-in-up">
                <Link
                    href={route('employees.create')}
                    className="group flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-3 py-2 text-xs font-bold text-white shadow-md shadow-violet-500/30 hover:shadow-lg hover:shadow-violet-500/40 hover:scale-105 transition-all"
                >
                    <Plus className="h-3 w-3" />
                    Add Employee
                </Link>
                <Link
                    href={route('leaves.create')}
                    className="group flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-pink-600 to-rose-600 px-3 py-2 text-xs font-bold text-white shadow-md shadow-pink-500/30 hover:shadow-lg hover:shadow-pink-500/40 hover:scale-105 transition-all"
                >
                    <CalendarCheck className="h-3 w-3" />
                    Request Leave
                </Link>
                <Link
                    href={route('salaries.create')}
                    className="group flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2 text-xs font-bold text-white shadow-md shadow-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/40 hover:scale-105 transition-all"
                >
                    <DollarSign className="h-3 w-3" />
                    Process Salary
                </Link>
            </div>

            {/* Bento Grid Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                {/* Featured Card - Monthly Payroll (spans 2 cols) */}
                <div className="md:col-span-2 group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-purple-600 to-pink-600 p-5 shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-all hover:scale-[1.02] animate-fade-in-up">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

                    <div className="relative">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30">
                                    <DollarSign className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-white/80 text-sm font-semibold">Monthly Payroll</p>
                                    <p className="text-white/60 text-xs">{stats.monthly_period}</p>
                                </div>
                            </div>
                            <Sparkles className="h-5 w-5 text-white/60 animate-pulse" />
                        </div>

                        <div className="mb-6">
                            <p className="text-3xl font-black text-white mb-2 tracking-tight">
                                {formatCurrency(stats.monthly_payroll)}
                            </p>
                            <div className="flex items-center gap-2 text-white/80">
                                <div className="flex items-center gap-1 bg-white/20 rounded-lg px-2 py-1">
                                    <TrendingUp className="h-3 w-3" />
                                    <span className="text-xs font-bold">On Track</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-3">
                                <p className="text-white/70 text-[10px] font-medium mb-0.5">Total Employees</p>
                                <p className="text-lg font-bold text-white">{stats.total_employees}</p>
                            </div>
                            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 p-3">
                                <p className="text-white/70 text-[10px] font-medium mb-0.5">Active</p>
                                <p className="text-lg font-bold text-white">{stats.active_employees}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Active Employees Card */}
                <div className="group relative overflow-hidden rounded-2xl bg-white p-4 shadow-md border border-slate-200/50 hover:shadow-xl hover:scale-[1.02] transition-all animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-60" />

                    <div className="relative">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/30">
                                <UserCheck className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 rounded-lg px-2 py-1">
                                <ArrowUp className="h-3 w-3" />
                                <span className="text-xs font-bold">+8%</span>
                            </div>
                        </div>

                        <p className="text-slate-600 text-xs font-semibold mb-0.5">Active Employees</p>
                        <p className="text-2xl font-black text-slate-900 mb-0.5">{stats.active_employees}</p>
                        <p className="text-slate-500 text-[10px]">of {stats.total_employees} total</p>
                    </div>
                </div>

                {/* Pending Leaves Card */}
                <div className="group relative overflow-hidden rounded-2xl bg-white p-4 shadow-md border border-slate-200/50 hover:shadow-xl hover:scale-[1.02] transition-all animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 opacity-60" />

                    <div className="relative">
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-md shadow-amber-500/30">
                                <CalendarCheck className="h-4 w-4 text-white" />
                            </div>
                            {stats.pending_leaves > 0 && (
                                <div className="flex items-center gap-1 text-amber-600 bg-amber-50 rounded-lg px-2 py-1 animate-pulse">
                                    <Clock className="h-3 w-3" />
                                    <span className="text-xs font-bold">Pending</span>
                                </div>
                            )}
                        </div>

                        <p className="text-slate-600 text-xs font-semibold mb-0.5">Pending Leaves</p>
                        <p className="text-2xl font-black text-slate-900 mb-0.5">{stats.pending_leaves}</p>
                        <p className="text-slate-500 text-[10px]">Awaiting approval</p>
                    </div>
                </div>
            </div>

            {/* Second Row - Department & Payroll Trend */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                {/* Department Distribution */}
                <div className="lg:col-span-2 rounded-2xl bg-white p-4 shadow-md border border-slate-200/50 hover:shadow-lg transition-all animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 shadow-md shadow-blue-500/30">
                                <Briefcase className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-slate-900">Department Distribution</h3>
                                <p className="text-xs text-slate-500">Employee allocation by department</p>
                            </div>
                        </div>
                        <Zap className="h-4 w-4 text-slate-400" />
                    </div>

                    <div className="space-y-3">
                        {department_counts.map((dept, idx) => (
                            <div key={dept.department} className="group animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="font-bold text-slate-700 group-hover:text-slate-900 transition-colors">{dept.department}</span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-slate-500">{((dept.total / stats.total_employees) * 100).toFixed(1)}%</span>
                                        <span className="font-black text-slate-900 bg-slate-100 rounded-lg px-2 py-0.5 text-sm">{dept.total}</span>
                                    </div>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100 relative">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 transition-all duration-1000 relative group-hover:shadow-lg group-hover:shadow-cyan-500/30"
                                        style={{ width: `${(dept.total / maxDeptValue) * 100}%` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer rounded-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Monthly Payroll Trend */}
                <div className="rounded-2xl bg-white p-4 shadow-md border border-slate-200/50 hover:shadow-lg transition-all animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 shadow-md shadow-emerald-500/30">
                            <TrendingUp className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">Payroll Trend</h3>
                            <p className="text-xs text-slate-500">Last 4 months</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        {monthly_salary_trend.slice(-4).reverse().map((month, idx) => (
                            <div
                                key={month.period}
                                className="group rounded-2xl border border-slate-200/50 p-4 hover:border-violet-300 hover:bg-gradient-to-r hover:from-violet-50/50 hover:to-purple-50/50 transition-all cursor-default animate-fade-in-up"
                                style={{ animationDelay: `${idx * 0.1}s` }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 text-xs font-black text-white shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                                            {month.period.slice(-2)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-800">{month.period}</p>
                                            <p className="text-xs text-slate-500">Total payroll</p>
                                        </div>
                                    </div>
                                    <p className="text-base font-black text-slate-900">{formatCurrency(month.total)}</p>
                                </div>
                            </div>
                        ))}

                        <div className="rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 p-5 shadow-lg shadow-violet-500/30">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-5 w-5 text-white" />
                                    <div>
                                        <p className="text-xs text-white/80 font-medium">Current Period</p>
                                        <p className="text-sm font-bold text-white">{stats.monthly_period}</p>
                                    </div>
                                </div>
                                <p className="text-lg font-black text-white">{formatCurrency(stats.monthly_payroll)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Leave Requests */}
            <div className="rounded-2xl bg-white p-4 shadow-md border border-slate-200/50 hover:shadow-lg transition-all animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 to-rose-500 shadow-md shadow-pink-500/30">
                            <Clock className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-900">Recent Leave Requests</h3>
                            <p className="text-xs text-slate-500">Latest leave applications</p>
                        </div>
                    </div>
                    {recent_leaves.length > 0 && (
                        <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 text-[10px] font-black text-white shadow-md shadow-amber-500/30">
                            {recent_leaves.filter(l => l.status === 'pending').length} Pending
                        </span>
                    )}
                </div>

                <div className="space-y-2">
                    {recent_leaves.length === 0 ? (
                        <div className="py-8 text-center">
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 mb-3 shadow-inner">
                                <CalendarCheck className="h-6 w-6 text-slate-400" />
                            </div>
                            <p className="text-slate-500 font-bold text-sm">No recent leave requests</p>
                            <p className="text-slate-400 text-xs mt-1">New leave requests will appear here</p>
                        </div>
                    ) : (
                        recent_leaves.map((leave, idx) => (
                            <div
                                key={leave.id}
                                className="group flex items-center justify-between rounded-xl border border-slate-200/50 p-3 hover:border-violet-300 hover:bg-gradient-to-r hover:from-violet-50/30 hover:to-purple-50/30 hover:shadow-md transition-all animate-fade-in-up"
                                style={{ animationDelay: `${idx * 0.05}s` }}
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-9 w-9 items-center justify-center rounded-xl font-black text-xs shadow-md transition-transform group-hover:scale-110 ${
                                        leave.type === 'sick' ? 'bg-gradient-to-br from-red-500 to-pink-500 text-white shadow-red-500/30' :
                                        leave.type === 'annual' ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-blue-500/30' :
                                        leave.type === 'personal' ? 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-purple-500/30' :
                                        'bg-gradient-to-br from-slate-500 to-slate-600 text-white shadow-slate-500/30'
                                    }`}>
                                        {leave.type.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-900 text-sm">
                                            {leave.employee?.name || 'Unknown'}
                                            <span className="ml-1.5 text-[10px] font-semibold text-slate-400 bg-slate-100 rounded px-1.5 py-0.5">{leave.employee?.employee_code}</span>
                                        </p>
                                        <p className="text-xs text-slate-600 flex items-center gap-1.5 mt-0.5">
                                            <span className="capitalize font-medium">{leave.type} leave</span>
                                            <span className="text-slate-300">•</span>
                                            <span className="font-semibold">{leave.total_days} day(s)</span>
                                            <span className="text-slate-300">•</span>
                                            <span>{leave.start_date} → {leave.end_date}</span>
                                        </p>
                                    </div>
                                </div>
                                <span className={`rounded-lg border-2 px-2.5 py-1 text-[10px] font-black ${
                                    leaveStatusColors[leave.status as keyof typeof leaveStatusColors]
                                }`}>
                                    {leave.status.toUpperCase()}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </Layout>
    );
}
