import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Salary, PaginatedData } from '@/types';
import { Plus, Trash2, Search, Zap, DollarSign, Calendar, TrendingUp, Filter, User, CheckCircle, Clock } from 'lucide-react';
import { useState } from 'react';
import { route } from '@/lib/route';

type SalariesIndexProps = {
    salaries: PaginatedData<Salary>;
    filters: { period?: string; status?: string; search?: string };
    periods: string[];
    current_period: string;
};

export default function SalariesIndex() {
    const { salaries, filters, periods, current_period } = usePage<PageProps<SalariesIndexProps>>().props;
    const { flash } = usePage<PageProps>().props;

    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [periodFilter, setPeriodFilter] = useState(filters.period || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');

    const handleSearch = () => {
        router.get(
            route('salaries.index'),
            { search: searchTerm, period: periodFilter, status: statusFilter },
            { preserveState: true }
        );
    };

    const handleGenerate = () => {
        if (confirm(`Generate salary records for ${current_period}?`)) {
            router.post(route('salaries.generate'), { period: current_period });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this salary record?')) {
            router.delete(route('salaries.destroy', { id }));
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <Layout title="Salary Management">
            <Head title="Salary Management" />

            {/* Header */}
            <div className="mb-8 flex items-center justify-between animate-fade-in-up">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Salary Management</h1>
                    <p className="text-slate-600">Manage employee payroll and compensation</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleGenerate}
                        className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 transition-all"
                    >
                        <Zap className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                        Auto Generate
                    </button>
                    <Link
                        href={route('salaries.create')}
                        className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50 hover:scale-105 transition-all"
                    >
                        <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                        Add Manual
                    </Link>
                </div>
            </div>

            {/* Filters */}
            <div className="mb-8 rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="lg:col-span-2">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by employee name..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                            />
                        </div>
                    </div>

                    {/* Period Filter */}
                    <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select
                            value={periodFilter}
                            onChange={(e) => setPeriodFilter(e.target.value)}
                            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-emerald-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Periods</option>
                            {periods.map((period) => (
                                <option key={period} value={period}>{period}</option>
                            ))}
                        </select>
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-emerald-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="paid">Paid</option>
                        </select>
                    </div>
                </div>

                {/* Search Button */}
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={handleSearch}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:scale-105 transition-all"
                    >
                        <Search className="h-4 w-4" />
                        Search
                    </button>
                </div>
            </div>

            {/* Salary Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {salaries.data.length === 0 ? (
                    <div className="col-span-full rounded-3xl bg-white p-16 text-center shadow-lg border border-slate-200/50">
                        <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-100 to-teal-100 mb-4 shadow-inner">
                            <DollarSign className="h-10 w-10 text-emerald-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No salary records found</h3>
                        <p className="text-slate-600 mb-6">Generate payroll automatically or add a manual record</p>
                        <div className="flex justify-center gap-3">
                            <button
                                onClick={handleGenerate}
                                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Zap className="h-5 w-5" />
                                Auto Generate
                            </button>
                            <Link
                                href={route('salaries.create')}
                                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/30 hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Plus className="h-5 w-5" />
                                Add Manual
                            </Link>
                        </div>
                    </div>
                ) : (
                    salaries.data.map((salary: any, idx: number) => (
                        <div
                            key={salary.id}
                            className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all animate-fade-in-up"
                            style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-bold text-lg shadow-lg">
                                        {salary.employee?.name?.charAt(0) || '?'}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">{salary.employee?.name}</h3>
                                        <p className="text-sm text-slate-500">{salary.employee?.employee_code}</p>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold ${
                                    salary.status === 'paid'
                                        ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                                        : 'bg-amber-100 text-amber-700 border-amber-200'
                                }`}>
                                    {salary.status === 'paid' ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                                    <span className="capitalize">{salary.status}</span>
                                </div>
                            </div>

                            {/* Period Badge */}
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 px-4 py-1.5 text-xs font-bold text-blue-700">
                                <Calendar className="h-3 w-3" />
                                {salary.period}
                            </div>

                            {/* Salary Breakdown */}
                            <div className="space-y-3 mb-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">Base Salary</span>
                                    <span className="text-sm font-bold text-slate-900">{formatCurrency(salary.base_salary)}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">Leave Days</span>
                                    <span className="text-sm font-bold text-slate-900">{salary.leave_days} day(s)</span>
                                </div>

                                {salary.deduction > 0 && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-600">Deduction</span>
                                        <span className="text-sm font-bold text-red-600">-{formatCurrency(salary.deduction)}</span>
                                    </div>
                                )}

                                {salary.bonus > 0 && (
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-600">Bonus</span>
                                        <span className="text-sm font-bold text-emerald-600">+{formatCurrency(salary.bonus)}</span>
                                    </div>
                                )}

                                {/* Net Salary Highlight */}
                                <div className="pt-3 border-t border-slate-200">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-slate-900">Net Salary</span>
                                        <div className="flex items-center gap-1.5">
                                            <DollarSign className="h-4 w-4 text-emerald-600" />
                                            <span className="text-lg font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                                                {formatCurrency(salary.net_salary)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-slate-100">
                                <button
                                    onClick={() => handleDelete(salary.id)}
                                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-500 to-slate-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-500/30 hover:shadow-xl hover:scale-105 transition-all"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Pagination */}
            {salaries.last_page > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    {salaries.links.map((link: any, index: number) => {
                        if (link.label.includes('Previous') || link.label.includes('Next')) {
                            return (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                                        !link.url
                                            ? 'opacity-30 cursor-not-allowed text-slate-400'
                                            : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            );
                        }
                        return (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`flex items-center justify-center min-w-[40px] rounded-xl px-3 py-2 text-sm font-bold transition-all ${
                                    link.active
                                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30'
                                        : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-emerald-500 hover:text-emerald-600'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        );
                    })}
                </div>
            )}
        </Layout>
    );
}
