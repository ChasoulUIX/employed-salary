import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Leave, PaginatedData } from '@/types';
import { Plus, CheckCircle, XCircle, Trash2, Search, Calendar, Clock } from 'lucide-react';
import { useState } from 'react';
import { route } from '@/lib/route';

type LeavesIndexProps = {
    leaves: PaginatedData<Leave>;
    filters: { status?: string; type?: string; search?: string };
};

export default function LeavesIndex() {
    const { leaves, filters } = usePage<PageProps<LeavesIndexProps>>().props;
    const { flash } = usePage<PageProps>().props;

    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [typeFilter, setTypeFilter] = useState(filters.type || '');

    const handleSearch = () => {
        router.get(
            route('leaves.index'),
            { search: searchTerm, status: statusFilter, type: typeFilter },
            { preserveState: true }
        );
    };

    const handleApprove = (id: number) => {
        if (confirm('Approve this leave request?')) {
            router.patch(route('leaves.approve', { id }));
        }
    };

    const handleReject = (id: number) => {
        if (confirm('Reject this leave request?')) {
            router.patch(route('leaves.reject', { id }));
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this leave record?')) {
            router.delete(route('leaves.destroy', { id }));
        }
    };

    return (
        <Layout title="Leave Requests">
            <Head title="Leave Requests" />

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
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="">All Types</option>
                        <option value="annual">Annual</option>
                        <option value="sick">Sick</option>
                        <option value="personal">Personal</option>
                        <option value="unpaid">Unpaid</option>
                    </select>
                    <button
                        onClick={handleSearch}
                        className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
                    >
                        Search
                    </button>
                </div>
                <Link
                    href={route('leaves.create')}
                    className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 transition-all"
                >
                    <Plus className="h-5 w-5" />
                    Add Leave
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm animate-fade-in-scale">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead>
                            <tr className="bg-gradient-to-r from-slate-50 to-amber-50/30">
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Employee</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Type</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Start Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">End Date</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Days</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Reason</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {leaves.data.map((leave, idx) => (
                                <tr key={leave.id} className="hover-row animate-fade-in-up transition-all hover:bg-amber-50/20" style={{ animationDelay: `${idx * 30}ms` }}>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm ${
                                                leave.type === 'sick' ? 'bg-gradient-to-br from-red-500 to-pink-600' :
                                                leave.type === 'annual' ? 'bg-gradient-to-br from-blue-500 to-indigo-600' :
                                                leave.type === 'personal' ? 'bg-gradient-to-br from-purple-500 to-pink-600' :
                                                'bg-gradient-to-br from-slate-500 to-slate-600'
                                            }`}>
                                                {leave.employee?.name?.charAt(0).toUpperCase() || '?'}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-slate-900">{leave.employee?.name || 'Unknown'}</div>
                                                <div className="text-xs text-slate-400">{leave.employee?.employee_code}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className={`rounded-xl border px-3 py-1.5 text-xs font-semibold capitalize ${
                                            leave.type === 'sick' ? 'bg-red-50 text-red-700 border-red-200' :
                                            leave.type === 'annual' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                            leave.type === 'personal' ? 'bg-purple-50 text-purple-700 border-purple-200' :
                                            'bg-slate-50 text-slate-700 border-slate-200'
                                        }`}>
                                            {leave.type}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
                                            <Calendar className="h-4 w-4 text-slate-400" />
                                            {leave.start_date}
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
                                            <Calendar className="h-4 w-4 text-slate-400" />
                                            {leave.end_date}
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className="inline-flex items-center justify-center min-w-[40px] rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-700 border border-amber-200">
                                            {leave.total_days}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 max-w-xs">
                                        <p className="truncate" title={leave.reason || ''}>{leave.reason || '-'}</p>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                                            leave.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                            leave.status === 'rejected' ? 'bg-red-50 text-red-700 border-red-200' :
                                            'bg-amber-50 text-amber-700 border-amber-200'
                                        }`}>
                                            {leave.status}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            {leave.status === 'pending' && (
                                                <>
                                                    <button
                                                        onClick={() => handleApprove(leave.id)}
                                                        className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 transition-all"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle className="h-4 w-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(leave.id)}
                                                        className="rounded-xl bg-red-50 p-2.5 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all"
                                                        title="Reject"
                                                    >
                                                        <XCircle className="h-4 w-4" />
                                                    </button>
                                                </>
                                            )}
                                            <button
                                                onClick={() => handleDelete(leave.id)}
                                                className="rounded-xl bg-slate-100 p-2.5 text-slate-600 hover:bg-slate-200 hover:text-slate-700 transition-all"
                                                title="Delete"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {leaves.data.length === 0 && (
                    <div className="py-16 text-center">
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                            <Clock className="h-8 w-8 text-slate-400" />
                        </div>
                        <p className="text-slate-500 font-medium">No leave requests found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search filters</p>
                    </div>
                )}

                {leaves.last_page > 1 && (
                    <div className="flex items-center justify-between border-t border-slate-100 bg-gradient-to-r from-slate-50 to-amber-50/20 px-6 py-4">
                        <div className="text-sm text-slate-600">
                            Showing <span className="font-semibold text-slate-900">{leaves.from}</span> to{' '}
                            <span className="font-semibold text-slate-900">{leaves.to}</span> of{' '}
                            <span className="font-semibold text-slate-900">{leaves.total}</span> results
                        </div>
                        <div className="flex items-center gap-1">
                            {leaves.links.map((link, index) => (
                                <Link key={index} href={link.url || '#'}
                                    className={`flex items-center justify-center min-w-[36px] rounded-xl px-3 py-2 text-sm font-bold transition-all ${
                                        link.active
                                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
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
