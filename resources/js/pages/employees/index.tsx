import { Head, Link, router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Employee, PaginatedData } from '@/types';
import { Plus, Edit, Trash2, Search, Users, Mail, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';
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

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <Layout title="Employees">
            <Head title="Employees" />

            {/* Toolbar */}
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up">
                <div className="flex flex-1 flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search employees..."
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
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <select
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="">All Departments</option>
                        {departments.map((dept) => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                    <button
                        onClick={handleSearch}
                        className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
                    >
                        Search
                    </button>
                </div>
                <Link
                    href={route('employees.create')}
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
                >
                    <Plus className="h-5 w-5" />
                    Add Employee
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm animate-fade-in-scale">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-100">
                        <thead>
                            <tr className="bg-gradient-to-r from-slate-50 to-indigo-50/30">
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Code</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Name</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Position</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Department</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Base Salary</th>
                                <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-500">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {employees.data.map((employee, idx) => (
                                <tr key={employee.id} className="hover-row animate-fade-in-up transition-all hover:bg-indigo-50/20" style={{ animationDelay: `${idx * 30}ms` }}>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className="inline-flex rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 border border-indigo-100">
                                            {employee.employee_code}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-sm font-bold text-white shadow-sm">
                                                {employee.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <div className="font-semibold text-slate-900">{employee.name}</div>
                                                <div className="text-xs text-slate-400 flex items-center gap-1">
                                                    <Mail className="h-3 w-3" />
                                                    {employee.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-700">{employee.position}</td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600">
                                            <Briefcase className="h-3 w-3" />
                                            {employee.department}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-bold text-slate-900">{formatCurrency(employee.base_salary)}</td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <span className={`rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                                            employee.status === 'active'
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                : 'bg-slate-100 text-slate-600 border-slate-200'
                                        }`}>
                                            {employee.status}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link
                                                href={route('employees.edit', { id: employee.id })}
                                                className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 transition-all"
                                                title="Edit"
                                            >
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <button
                                                onClick={() => handleDelete(employee.id)}
                                                className="rounded-xl bg-red-50 p-2.5 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all"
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

                {employees.data.length === 0 && (
                    <div className="py-16 text-center">
                        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 mb-4">
                            <Users className="h-8 w-8 text-slate-400" />
                        </div>
                        <p className="text-slate-500 font-medium">No employees found</p>
                        <p className="text-slate-400 text-sm mt-1">Try adjusting your search filters</p>
                    </div>
                )}

                {/* Pagination */}
                {employees.last_page > 1 && (
                    <div className="flex items-center justify-between border-t border-slate-100 bg-gradient-to-r from-slate-50 to-indigo-50/20 px-6 py-4">
                        <div className="text-sm text-slate-600">
                            Showing <span className="font-semibold text-slate-900">{employees.from}</span> to{' '}
                            <span className="font-semibold text-slate-900">{employees.to}</span> of{' '}
                            <span className="font-semibold text-slate-900">{employees.total}</span> results
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex gap-1">
                                {employees.links.map((link, index) => {
                                    if (link.label.includes('Previous')) {
                                        return (
                                            <Link key={index} href={link.url || '#'}
                                                className={`flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                                    !link.url ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white border border-slate-200 text-slate-600'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    }
                                    if (link.label.includes('Next')) {
                                        return (
                                            <Link key={index} href={link.url || '#'}
                                                className={`flex items-center gap-1 rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                                                    !link.url ? 'opacity-30 cursor-not-allowed' : 'hover:bg-white border border-slate-200 text-slate-600'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        );
                                    }
                                    return (
                                        <Link key={index} href={link.url || '#'}
                                            className={`flex items-center justify-center min-w-[36px] rounded-xl px-3 py-2 text-sm font-bold transition-all ${
                                                link.active
                                                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                                                    : 'border border-slate-200 text-slate-600 hover:bg-white'
                                            } ${!link.url && 'opacity-30 cursor-not-allowed'}`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
