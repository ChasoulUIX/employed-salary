import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps } from '@/types';
import { Plus, Check, X, Trash2, Calendar, User, Clock, Filter, Search, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { route } from '@/lib/route';

export default function LeavesIndex() {
    const { leaves, filters } = usePage<PageProps>().props as any;
    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [typeFilter, setTypeFilter] = useState(filters.type || '');

    const handleSearch = () => {
        router.get(route('leaves.index'), {
            search: searchTerm,
            status: statusFilter,
            type: typeFilter,
        }, {
            preserveState: true,
        });
    };

    const handleApprove = (id: number) => {
        if (confirm('Are you sure you want to approve this leave request?')) {
            router.put(route('leaves.update', { id }), { status: 'approved' });
        }
    };

    const handleReject = (id: number) => {
        if (confirm('Are you sure you want to reject this leave request?')) {
            router.put(route('leaves.update', { id }), { status: 'rejected' });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this leave request?')) {
            router.delete(route('leaves.destroy', { id }));
        }
    };

    const getStatusBadge = (status: string) => {
        const badges = {
            pending: 'bg-amber-100 text-amber-700 border-amber-200',
            approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
            rejected: 'bg-red-100 text-red-700 border-red-200',
        };
        return badges[status as keyof typeof badges] || badges.pending;
    };

    const getStatusIcon = (status: string) => {
        const icons = {
            pending: <AlertCircle className="h-4 w-4" />,
            approved: <CheckCircle className="h-4 w-4" />,
            rejected: <XCircle className="h-4 w-4" />,
        };
        return icons[status as keyof typeof icons] || icons.pending;
    };

    const getTypeBadge = (type: string) => {
        const badges = {
            annual: 'bg-blue-100 text-blue-700 border-blue-200',
            sick: 'bg-purple-100 text-purple-700 border-purple-200',
            personal: 'bg-pink-100 text-pink-700 border-pink-200',
            unpaid: 'bg-slate-100 text-slate-700 border-slate-200',
        };
        return badges[type as keyof typeof badges] || badges.annual;
    };

    return (
        <Layout title="Leave Management">
            <Head title="Leave Management" />

            {/* Header */}
            <div className="mb-8 flex items-center justify-between animate-fade-in-up">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 mb-2">Leave Management</h1>
                    <p className="text-slate-600">Manage employee leave requests and approvals</p>
                </div>
                <Link
                    href={route('leaves.create')}
                    className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105 transition-all"
                >
                    <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                    New Request
                </Link>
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
                                placeholder="Search by employee name or code..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3 text-sm font-medium focus:border-amber-500 focus:bg-white transition-all"
                            />
                        </div>
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-amber-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>

                    {/* Type Filter */}
                    <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-amber-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">All Types</option>
                            <option value="annual">Annual</option>
                            <option value="sick">Sick</option>
                            <option value="personal">Personal</option>
                            <option value="unpaid">Unpaid</option>
                        </select>
                    </div>
                </div>

                {/* Search Button */}
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={handleSearch}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105 transition-all"
                    >
                        <Search className="h-4 w-4" />
                        Search
                    </button>
                </div>
            </div>

            {/* Leave Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {leaves.data.length === 0 ? (
                    <div className="col-span-full rounded-3xl bg-white p-16 text-center shadow-lg border border-slate-200/50">
                        <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 mb-4 shadow-inner">
                            <Calendar className="h-10 w-10 text-amber-600" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No leave requests found</h3>
                        <p className="text-slate-600 mb-6">Try adjusting your search or create a new leave request</p>
                        <Link
                            href={route('leaves.create')}
                            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:scale-105 transition-all"
                        >
                            <Plus className="h-5 w-5" />
                            Create First Request
                        </Link>
                    </div>
                ) : (
                    leaves.data.map((leave: any, idx: number) => (
                        <div
                            key={leave.id}
                            className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all animate-fade-in-up"
                            style={{ animationDelay: `${idx * 0.05}s` }}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white font-bold text-lg shadow-lg">
                                        {leave.employee?.name?.charAt(0) || '?'}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900">{leave.employee?.name}</h3>
                                        <p className="text-sm text-slate-500">{leave.employee?.employee_code}</p>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-xs font-bold ${getStatusBadge(leave.status)}`}>
                                    {getStatusIcon(leave.status)}
                                    <span className="capitalize">{leave.status}</span>
                                </div>
                            </div>

                            {/* Leave Details */}
                            <div className="space-y-3 mb-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">Type</span>
                                    <span className={`rounded-full border-2 px-3 py-1 text-xs font-bold capitalize ${getTypeBadge(leave.type)}`}>
                                        {leave.type}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">Duration</span>
                                    <span className="text-sm font-bold text-slate-900">{leave.total_days} day(s)</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">From</span>
                                    <span className="text-sm font-bold text-slate-900">{leave.start_date}</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-slate-600">To</span>
                                    <span className="text-sm font-bold text-slate-900">{leave.end_date}</span>
                                </div>

                                {leave.reason && (
                                    <div className="pt-3 border-t border-slate-100">
                                        <p className="text-xs font-semibold text-slate-600 mb-1">Reason</p>
                                        <p className="text-sm text-slate-700">{leave.reason}</p>
                                    </div>
                                )}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-slate-100">
                                {leave.status === 'pending' && (
                                    <>
                                        <button
                                            onClick={() => handleApprove(leave.id)}
                                            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-105 transition-all"
                                        >
                                            <Check className="h-4 w-4" />
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(leave.id)}
                                            className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-500/30 hover:shadow-xl hover:scale-105 transition-all"
                                        >
                                            <X className="h-4 w-4" />
                                            Reject
                                        </button>
                                    </>
                                )}
                                {leave.status !== 'pending' && (
                                    <button
                                        onClick={() => handleDelete(leave.id)}
                                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-slate-500 to-slate-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-slate-500/30 hover:shadow-xl hover:scale-105 transition-all"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Pagination */}
            {leaves.last_page > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    {leaves.links.map((link: any, index: number) => {
                        if (link.label.includes('Previous') || link.label.includes('Next')) {
                            return (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`flex items-center justify-center rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                                        !link.url
                                            ? 'opacity-30 cursor-not-allowed text-slate-400'
                                            : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-amber-500 hover:text-amber-600'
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
                                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30'
                                        : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-amber-500 hover:text-amber-600'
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
