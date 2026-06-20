import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Employee, PaginatedData } from '@/types';
import { Plus, Edit, Trash2, Search, Users, Mail, Briefcase, Filter, X } from 'lucide-react';
import { useState } from 'react';
import { route } from '@/lib/route';

type EmployeesIndexProps = {
    employees: PaginatedData<Employee>;
    filters: { search?: string; status?: string; department?: string };
    departments: string[];
};

export default function EmployeesIndex() {
    const { employees, filters, departments } = usePage<PageProps<EmployeesIndexProps>>().props;
    const { flash } = usePage<PageProps>().props;

    const [searchTerm, setSearchTerm] = useState(filters.search || '');
    const [statusFilter, setStatusFilter] = useState(filters.status || '');
    const [departmentFilter, setDepartmentFilter] = useState(filters.department || '');

    const handleSearch = () => {
        router.get(
            route('employees.index'),
            { search: searchTerm, status: statusFilter, department: departmentFilter },
            { preserveState: true }
        );
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this employee?')) {
            router.delete(route('employees.destroy', { id }));
        }
    };

    const clearFilters = () => {
        setSearchTerm('');
        setStatusFilter('');
        setDepartmentFilter('');
        router.get(route('employees.index'));
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    const hasActiveFilters = searchTerm || statusFilter || departmentFilter;

    return (
        <Layout title="Employees">
            <Head title="Employees" />

            {/* Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-1">Team Members</h2>
                    <p className="text-slate-600">Manage your organization's workforce</p>
                </div>
                <Link
                    href={route('employees.create')}
                    className="group flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/50 hover:scale-105 transition-all"
                >
                    <Plus className="h-5 w-5 group-hover:rotate-90 transition-transform" />
                    Add Employee
                </Link>
            </div>

            {/* Search and Filters */}
            <div className="mb-6 rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex flex-col gap-4">
                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or employee code..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 py-4 pl-14 pr-4 text-sm font-medium focus:border-violet-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Filter Controls */}
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Briefcase className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <select
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                                className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-violet-500 focus:bg-white transition-all appearance-none cursor-pointer"
                            >
                                <option value="">All Departments</option>
                                {departments.map((dept) => (
                                    <option key={dept} value={dept}>{dept}</option>
                                ))}
                            </select>
                        </div>

                        <div className="relative flex-1">
                            <Filter className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-11 pr-4 py-3 text-sm font-semibold focus:border-violet-500 focus:bg-white transition-all appearance-none cursor-pointer"
                            >
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={handleSearch}
                                className="flex-1 sm:flex-none rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/30 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-105 transition-all"
                            >
                                Search
                            </button>
                            {hasActiveFilters && (
                                <button
                                    onClick={clearFilters}
                                    className="flex items-center gap-2 rounded-xl border-2 border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all"
                                >
                                    <X className="h-4 w-4" />
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Active Filters */}
                    {hasActiveFilters && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {searchTerm && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold text-violet-700">
                                    Search: {searchTerm}
                                    <button onClick={() => { setSearchTerm(''); handleSearch(); }} className="hover:text-violet-900">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {departmentFilter && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                                    {departmentFilter}
                                    <button onClick={() => { setDepartmentFilter(''); handleSearch(); }} className="hover:text-blue-900">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                            {statusFilter && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                    {statusFilter}
                                    <button onClick={() => { setStatusFilter(''); handleSearch(); }} className="hover:text-emerald-900">
                                        <X className="h-3 w-3" />
                                    </button>
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Employee Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {employees.data.map((employee, idx) => (
                    <div
                        key={employee.id}
                        className="group relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 hover:shadow-2xl hover:scale-[1.02] transition-all animate-fade-in-up"
                        style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                        {/* Status indicator */}
                        <div className="absolute top-4 right-4">
                            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                                employee.status === 'active'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-slate-100 text-slate-600'
                            }`}>
                                <span className={`h-1.5 w-1.5 rounded-full ${
                                    employee.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                                }`} />
                                {employee.status}
                            </span>
                        </div>

                        {/* Employee Info */}
                        <div className="mb-5">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="relative">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-pink-500 text-2xl font-black text-white shadow-xl">
                                        {employee.name.charAt(0).toUpperCase()}
                                    </div>
                                    {employee.status === 'active' && (
                                        <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-emerald-400 border-3 border-white shadow-lg" />
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-lg font-bold text-slate-900 truncate">{employee.name}</h3>
                                    <p className="text-sm text-slate-500 font-medium">{employee.position}</p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Mail className="h-4 w-4 text-slate-400" />
                                    <span className="truncate">{employee.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                    <Briefcase className="h-4 w-4 text-slate-400" />
                                    <span>{employee.department}</span>
                                </div>
                            </div>
                        </div>

                        {/* Salary */}
                        <div className="mb-5 rounded-2xl bg-gradient-to-r from-violet-50 to-purple-50 p-4 border border-violet-100">
                            <p className="text-xs text-violet-600 font-semibold mb-1">Base Salary</p>
                            <p className="text-xl font-black text-slate-900">{formatCurrency(employee.base_salary)}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <Link
                                href={route('employees.edit', { id: employee.id })}
                                className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:scale-105 transition-all"
                            >
                                <Edit className="h-4 w-4" />
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(employee.id)}
                                className="flex items-center justify-center rounded-xl bg-red-50 p-2.5 text-red-600 hover:bg-red-100 hover:scale-110 transition-all"
                                title="Delete"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Empty State */}
            {employees.data.length === 0 && (
                <div className="rounded-3xl bg-white p-16 text-center shadow-lg border border-slate-200/50 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 mb-4 shadow-inner">
                        <Users className="h-10 w-10 text-slate-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">No employees found</h3>
                    <p className="text-slate-600 mb-6">Try adjusting your search filters or add a new employee</p>
                    <Link
                        href={route('employees.create')}
                        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/30 hover:shadow-xl hover:scale-105 transition-all"
                    >
                        <Plus className="h-5 w-5" />
                        Add First Employee
                    </Link>
                </div>
            )}

            {/* Pagination */}
            {employees.last_page > 1 && (
                <div className="mt-8 rounded-3xl bg-white p-6 shadow-lg border border-slate-200/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-slate-600">
                            Showing <span className="font-bold text-slate-900">{employees.from}</span> to{' '}
                            <span className="font-bold text-slate-900">{employees.to}</span> of{' '}
                            <span className="font-bold text-slate-900">{employees.total}</span> employees
                        </div>
                        <div className="flex gap-1">
                            {employees.links.map((link, index) => {
                                if (link.label.includes('Previous') || link.label.includes('Next')) {
                                    return (
                                        <Link key={index} href={link.url || '#'}
                                            className={`flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                                                !link.url ? 'opacity-30 cursor-not-allowed' : 'hover:bg-slate-100 text-slate-600'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    );
                                }
                                return (
                                    <Link key={index} href={link.url || '#'}
                                        className={`flex items-center justify-center min-w-[36px] rounded-xl px-3 py-2 text-sm font-bold transition-all ${
                                            link.active
                                                ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/30'
                                                : 'text-slate-600 hover:bg-slate-100'
                                        } ${!link.url && 'opacity-30 cursor-not-allowed'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </Layout>
    );
}
