import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps } from '@/types';
import { type FormEvent } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, User, Save, Mail, Phone, Briefcase, DollarSign, Calendar, Sparkles, Hash } from 'lucide-react';

export default function Edit() {
    const { errors } = usePage<PageProps>().props;
    const { employee } = usePage<PageProps>().props as any;

    const { data, setData, put, processing } = useForm({
        name: employee.name,
        email: employee.email,
        phone: employee.phone || '',
        position: employee.position,
        department: employee.department,
        base_salary: employee.base_salary,
        hire_date: employee.hire_date,
        status: employee.status,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route('employees.update', { id: employee.id }));
    };

    return (
        <Layout title="Edit Employee">
            <Head title="Edit Employee" />

            <div className="mx-auto max-w-3xl animate-fade-in-up">
                {/* Header */}
                <div className="mb-8 flex items-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div className="flex-1">
                        <h2 className="text-3xl font-black text-slate-900">Edit Employee</h2>
                        <p className="text-slate-600">Update employee information</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-100 to-purple-100 border border-violet-200">
                        <Hash className="h-4 w-4 text-violet-600" />
                        <span className="text-sm font-bold text-violet-700">{employee.employee_code}</span>
                    </div>
                </div>

                {/* Form Card */}
                <div className="rounded-3xl bg-white p-8 shadow-2xl border border-slate-200/50 relative overflow-hidden">
                    {/* Decorative gradient */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-200/30 to-cyan-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <div className="relative">
                        {/* Icon Header */}
                        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 shadow-xl shadow-blue-500/30">
                                <User className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Employee Details</h3>
                                <p className="text-slate-600 text-sm">Modify the information below</p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Personal Information */}
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Sparkles className="h-4 w-4 text-blue-500" />
                                    Personal Information
                                </h4>
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Full Name <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="text"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="John Doe"
                                                required
                                            />
                                        </div>
                                        {errors.name && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Email Address <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="email"
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="john@company.com"
                                                required
                                            />
                                        </div>
                                        {errors.email && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Phone Number
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="tel"
                                                value={data.phone}
                                                onChange={(e) => setData('phone', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="+62 812 3456 7890"
                                            />
                                        </div>
                                        {errors.phone && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.phone}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Work Information */}
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Briefcase className="h-4 w-4 text-cyan-500" />
                                    Work Information
                                </h4>
                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Position <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="text"
                                                value={data.position}
                                                onChange={(e) => setData('position', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="Software Engineer"
                                                required
                                            />
                                        </div>
                                        {errors.position && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.position}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Department <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="text"
                                                value={data.department}
                                                onChange={(e) => setData('department', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="Engineering"
                                                required
                                            />
                                        </div>
                                        {errors.department && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.department}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Base Salary <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="number"
                                                value={data.base_salary}
                                                onChange={(e) => setData('base_salary', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                placeholder="10000000"
                                                min="0"
                                                required
                                            />
                                        </div>
                                        {errors.base_salary && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.base_salary}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Hire Date <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <Calendar className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
                                            <input
                                                type="date"
                                                value={data.hire_date}
                                                onChange={(e) => setData('hire_date', e.target.value)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 pl-12 pr-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                                required
                                            />
                                        </div>
                                        {errors.hire_date && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.hire_date}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Status <span className="text-red-500">*</span>
                                        </label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-blue-500 focus:bg-white transition-all"
                                            required
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                        </select>
                                        {errors.status && <p className="mt-2 text-xs text-red-600 font-semibold">{errors.status}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-6 border-t border-slate-200">
                                <button
                                    type="button"
                                    onClick={() => window.history.back()}
                                    className="rounded-xl border-2 border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <Save className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
