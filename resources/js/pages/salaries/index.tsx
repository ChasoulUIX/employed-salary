import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Salary, PaginatedData } from '@/types';
import { Plus, Trash2, Search, Zap, DollarSign, Calendar, TrendingUp } from 'lucide-react';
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
        <Layout title="Salaries">
            <Head title="Salaries" />

            {/* Toolbar */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by employee name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 pl-12 pr-4 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                        />
                    </div>
                    <select
                        value={periodFilter}
                        onChange={(e) => setPeriodFilter(e.target.value)}
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="">All Periods</option>
                        {periods.map((period) => (
                            <option key={period} value={period}>{period}</option>
                        ))}
                    </select>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                    </select>
                    <button
                        onClick={handleSearch}
                        className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
                    >
                        Search
                    </button>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={handleGenerate}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
                    >
                        <Zap className="h-5 w-5" />
                        Generate
                    </button>
                    <Link
                        href={route('salaries.create')}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
                    >
                        <Plus className="h-5 w-5" />
                        Add Manual
                    </Link>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm animate-fade-in-scale">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead>
                            <tr className="bg-gradient-to-r from-slate-50 to-emerald-50/30">
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Employee</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Period</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Base Salary</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Leave Days</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Deduction</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Net Salary</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {salaries.data.map((salary, idx) => (
                                <tr key={salary.id} className="hover-row animate-fade-in-up transition-all hover:bg-emerald-50/20" style={{ animationDelay: `${idx * 30}ms` }}>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-sm font-bold text-white shadow-sm">
                                                {salary.employee?.name?.charAt(0).toUpperCase() || '?'}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-slate-900">{salary.employee?.name || 'Unknown'}</div>
                                                <div className="text-xs text-slate-400">{salary.employee?.employee_code}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 border border-blue-100">
                                            <Calendar className="h-3 w-3" />
                                            {salary.period}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">{formatCurrency(salary.base_salary)}</td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">{salary.leave_days} day(s)</td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-red-600">-{formatCurrency(salary.deduction)}</td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <DollarSign className="h-4 w-4 text-emerald-600" />
                                            <span className="text-sm font-bold text-slate-900">{formatCurrency(salary.net_salary)}</span>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                                            salary.status === 'paid'
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                : 'bg-amber-50 text-amber-700 border-amber-200'
                                        }`}>
                                            {salary.status}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(salary.id)}
                                            className="rounded-xl bg-red-50 p-2.5 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {salaries.data.length === 0 && (
                    <div className="py-16 text-center">
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                            <TrendingUp className="h-8 w-8 text-slate-400" />
                        </div>
                        <p className="text-slate-500 font-medium">No salary records found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search filters</p>
                    </div>
                )}

                {salaries.last_page > 1 && (
                    <div className="flex items-center justify-between border-t border-slate-100 bg-gradient-to-r from-slate-50 to-emerald-50/20 px-6 py-4">
                        <div className="text-sm text-slate-600">
                            Showing <span className="font-semibold text-slate-900">{salaries.from}</span> to{' '}
                            <span className="font-semibold text-slate-900">{salaries.to}</span> of{' '}
                            <span className="font-semibold text-slate-900">{salaries.total}</span> results
                        </div>
                        <div className="flex items-center gap-1">
                            {salaries.links.map((link, index) => (
                                <Link key={index} href={link.url || '#'}
                                    className={`flex items-center justify-center min-w-[36px] rounded-xl px-3 py-2 text-sm font-bold transition-all ${
                                        link.active
                                            ? 'bg-gradient-to-r from-emerald-600 to-green-500 text-white shadow-md'
                                            : 'border border-slate-200 text-slate-600 hover:bg-white'
                                    } ${!link.url && 'opacity-30 cursor-not-allowed'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
