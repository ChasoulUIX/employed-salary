import { Head, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Stats, Leave } from '@/types';
import { Users, UserCheck, CalendarCheck, DollarSign, TrendingUp, Clock, ArrowUp, ArrowDown, Briefcase } from 'lucide-react';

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

    const statCards = [
        {
            name: 'Total Employees',
            value: stats.total_employees,
            icon: Users,
            change: '+12%',
            changeUp: true,
            gradient: 'from-blue-600 to-blue-400',
            bgLight: 'bg-blue-50',
        },
        {
            name: 'Active Employees',
            value: stats.active_employees,
            icon: UserCheck,
            change: '+8%',
            changeUp: true,
            gradient: 'from-emerald-600 to-emerald-400',
            bgLight: 'bg-emerald-50',
        },
        {
            name: 'Pending Leaves',
            value: stats.pending_leaves,
            icon: CalendarCheck,
            change: stats.pending_leaves > 0 ? '+2' : '0',
            changeUp: false,
            gradient: 'from-amber-600 to-amber-400',
            bgLight: 'bg-amber-50',
        },
        {
            name: 'Monthly Payroll',
            value: formatCurrency(stats.monthly_payroll),
            icon: DollarSign,
            change: '',
            changeUp: true,
            gradient: 'from-indigo-600 to-purple-600',
            bgLight: 'bg-indigo-50',
        },
    ];

    const leaveStatusColors = {
        approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        pending: 'bg-amber-50 text-amber-700 border-amber-200',
        rejected: 'bg-red-50 text-red-700 border-red-200',
    };

    return (
        <Layout title="Dashboard">
            <Head title="Dashboard" />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 stagger-children mb-8">
                {statCards.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.name}
                            className="stat-card group relative overflow-hidden animate-fade-in-up rounded-2xl bg-white p-6 shadow-sm hover:shadow-xl border border-slate-100"
                        >
                            <div className="flex items-start justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm font-medium text-slate-500">{stat.name}</p>
                                    <p className="text-3xl font-bold text-slate-900 tracking-tight">{stat.value}</p>
                                    {stat.change && (
                                        <div className={`flex items-center gap-1 text-xs font-medium ${stat.changeUp ? 'text-emerald-600' : 'text-red-500'}`}>
                                            {stat.changeUp ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                                            <span>{stat.change} from last month</span>
                                        </div>
                                    )}
                                </div>
                                <div className={`stat-icon rounded-2xl p-3.5 ${stat.bgLight} transition-transform`}>
                                    <Icon className={`h-6 w-6 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent`} />
                                </div>
                            </div>
                            <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.gradient} opacity-30`} />
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
                {/* Department Distribution */}
                <div className="lg:col-span-2 rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <div className="rounded-xl bg-indigo-50 p-2">
                                <Briefcase className="h-5 w-5 text-indigo-600" />
                            </div>
                            Department Distribution
                        </h3>
                    </div>
                    <div className="space-y-4">
                        {department_counts.map((dept, idx) => (
                            <div key={dept.department} className="animate-fade-in-up" style={{ animationDelay: `${idx * 80}ms` }}>
                                <div className="mb-2 flex items-center justify-between text-sm">
                                    <span className="font-semibold text-slate-700">{dept.department}</span>
                                    <span className="font-bold text-slate-900">{dept.total}</span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 relative"
                                        style={{ width: `${(dept.total / maxDeptValue) * 100}%` }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer rounded-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Monthly Payroll Trend */}
                <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                            <div className="rounded-xl bg-emerald-50 p-2">
                                <TrendingUp className="h-5 w-5 text-emerald-600" />
                            </div>
                            Monthly Payroll
                        </h3>
                    </div>
                    <div className="space-y-3">
                        {monthly_salary_trend.slice(-4).reverse().map((month, idx) => (
                            <div
                                key={month.period}
                                className="group rounded-xl border border-slate-100 p-4 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all cursor-default animate-fade-in-up"
                                style={{ animationDelay: `${idx * 80}ms` }}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-xs font-bold text-white shadow-md group-hover:shadow-lg transition-all">
                                            {month.period.slice(-2)}
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-slate-800">{month.period}</p>
                                            <p className="text-xs text-slate-400">Total payroll</p>
                                        </div>
                                    </div>
                                    <p className="text-lg font-bold text-slate-900">{formatCurrency(month.total)}</p>
                                </div>
                            </div>
                        ))}
                        <div className="rounded-xl bg-gradient-to-r from-indigo-50 to-purple-50 p-4 border border-indigo-100">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm font-semibold text-indigo-800">
                                    <DollarSign className="h-4 w-4" />
                                    <span>Current ({stats.monthly_period})</span>
                                </div>
                                <p className="text-xl font-bold gradient-text">{formatCurrency(stats.monthly_payroll)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Leave Requests */}
            <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                        <div className="rounded-xl bg-amber-50 p-2">
                            <Clock className="h-5 w-5 text-amber-600" />
                        </div>
                        Recent Leave Requests
                    </h3>
                    {recent_leaves.length > 0 && (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-700">
                            {recent_leaves.filter(l => l.status === 'pending').length} pending
                        </span>
                    )}
                </div>
                <div className="space-y-3">
                    {recent_leaves.length === 0 ? (
                        <div className="py-12 text-center">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                                <CalendarCheck className="h-8 w-8 text-slate-400" />
                            </div>
                            <p className="text-slate-500 font-medium">No recent leave requests</p>
                        </div>
                    ) : (
                        recent_leaves.map((leave, idx) => (
                            <div
                                key={leave.id}
                                className="flex items-center justify-between rounded-xl border border-slate-100 p-4 hover:border-slate-200 hover:bg-slate-50/50 transition-all animate-fade-in-up"
                                style={{ animationDelay: `${idx * 50}ms` }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl font-bold text-sm shadow-sm ${
                                        leave.type === 'sick' ? 'bg-red-50 text-red-600' :
                                        leave.type === 'annual' ? 'bg-blue-50 text-blue-600' :
                                        leave.type === 'personal' ? 'bg-purple-50 text-purple-600' : 'bg-slate-50 text-slate-600'
                                    }`}>
                                        {leave.type.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {leave.employee?.name || 'Unknown'}
                                            <span className="ml-2 text-xs font-normal text-slate-400">{leave.employee?.employee_code}</span>
                                        </p>
                                        <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                                            <span className="capitalize">{leave.type} leave</span>
                                            <span className="text-slate-300">·</span>
                                            <span>{leave.total_days} day(s)</span>
                                            <span className="text-slate-300">·</span>
                                            <span>{leave.start_date} → {leave.end_date}</span>
                                        </p>
                                    </div>
                                </div>
                                <span className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                                    leaveStatusColors[leave.status as keyof typeof leaveStatusColors]
                                }`}>
                                    {leave.status}
                                </span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </Layout>
    );
}
