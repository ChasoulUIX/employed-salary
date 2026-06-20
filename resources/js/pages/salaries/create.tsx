import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps } from '@/types';
import { type FormEvent } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, DollarSign, Save, User, Calendar, Calculator, TrendingUp, Sparkles, FileText, Plus, Minus } from 'lucide-react';

export default function SalariesCreate() {
    const { employees, errors } = usePage<PageProps>().props as any;

    const { data, setData, post, processing } = useForm({
        employee_id: '',
        period: new Date().toISOString().slice(0, 7),
        base_salary: '',
        working_days: 22,
        leave_days: 0,
        bonus: 0,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('salaries.store'));
    };

    const calculateNetSalary = () => {
        const baseSalary = parseFloat(data.base_salary) || 0;
        const dailyRate = data.working_days > 0 ? baseSalary / data.working_days : 0;
        const deduction = dailyRate * data.leave_days;
        const netSalary = baseSalary - deduction + data.bonus;
        return Math.max(0, netSalary);
    };

    const calculateDeduction = () => {
        const baseSalary = parseFloat(data.base_salary) || 0;
        const dailyRate = data.working_days > 0 ? baseSalary / data.working_days : 0;
        return dailyRate * data.leave_days;
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <Layout title="Create Salary Record">
            <Head title="Create Salary Record" />

            <div className="mx-auto max-w-4xl animate-fade-in-up">
                {/* Header */}
                <div className="mb-8 flex items-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900">Create Salary Record</h2>
                        <p className="text-slate-600">Add a new payroll record for an employee</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form Card */}
                    <div className="lg:col-span-2 rounded-3xl bg-white p-8 shadow-2xl border border-slate-200/50 relative overflow-hidden">
                        {/* Decorative gradient */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-200/30 to-teal-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                        <div className="relative">
                            {/* Icon Header */}
                            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 shadow-xl shadow-emerald-500/30">
                                    <DollarSign className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-slate-900">Salary Details</h3>
                                    <p className="text-slate-600 text-sm">Fill in the compensation information</p>
                                </div>
                            </div>

                            <form onSubmit={submit} className="space-y-6">
                                {/* Employee Selection */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                        <User className="h-4 w-4 text-emerald-500" />
                                        Employee <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={data.employee_id}
                                        onChange={(e) => setData('employee_id', e.target.value)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                        required
                                    >
                                        <option value="">Select an employee...</option>
                                        {employees.map((employee: any) => (
                                            <option key={employee.id} value={employee.id}>
                                                {employee.employee_code} - {employee.name} ({employee.position})
                                            </option>
                                        ))}
                                    </select>
                                    {errors.employee_id && (
                                        <p className="mt-2 text-xs text-red-600 font-semibold">{errors.employee_id}</p>
                                    )}
                                </div>

                                {/* Period */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-teal-500" />
                                        Period <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="month"
                                        value={data.period}
                                        onChange={(e) => setData('period', e.target.value)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                        required
                                    />
                                    {errors.period && (
                                        <p className="mt-2 text-xs text-red-600 font-semibold">{errors.period}</p>
                                    )}
                                </div>

                                {/* Base Salary */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                        <DollarSign className="h-4 w-4 text-emerald-500" />
                                        Base Salary <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        value={data.base_salary}
                                        onChange={(e) => setData('base_salary', e.target.value)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                        placeholder="Enter base salary amount"
                                        min="0"
                                        step="100000"
                                        required
                                    />
                                    {errors.base_salary && (
                                        <p className="mt-2 text-xs text-red-600 font-semibold">{errors.base_salary}</p>
                                    )}
                                </div>

                                {/* Working & Leave Days */}
                                <div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                        <Calculator className="h-4 w-4 text-cyan-500" />
                                        Attendance
                                    </h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-600 mb-2">Working Days</label>
                                            <input
                                                type="number"
                                                value={data.working_days}
                                                onChange={(e) => setData('working_days', parseInt(e.target.value) || 0)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                                min="0"
                                                max="31"
                                                required
                                            />
                                            {errors.working_days && (
                                                <p className="mt-2 text-xs text-red-600 font-semibold">{errors.working_days}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-600 mb-2">Leave Days</label>
                                            <input
                                                type="number"
                                                value={data.leave_days}
                                                onChange={(e) => setData('leave_days', parseInt(e.target.value) || 0)}
                                                className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                                min="0"
                                                max="31"
                                                required
                                            />
                                            {errors.leave_days && (
                                                <p className="mt-2 text-xs text-red-600 font-semibold">{errors.leave_days}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Bonus */}
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                        <Plus className="h-4 w-4 text-emerald-500" />
                                        Bonus
                                    </label>
                                    <input
                                        type="number"
                                        value={data.bonus}
                                        onChange={(e) => setData('bonus', parseFloat(e.target.value) || 0)}
                                        className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-emerald-500 focus:bg-white transition-all"
                                        placeholder="Enter bonus amount (optional)"
                                        min="0"
                                        step="100000"
                                    />
                                    {errors.bonus && (
                                        <p className="mt-2 text-xs text-red-600 font-semibold">{errors.bonus}</p>
                                    )}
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
                                        className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                    >
                                        <Save className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                        {processing ? 'Saving...' : 'Save Salary Record'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Summary Card */}
                    <div className="rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 shadow-2xl text-white relative overflow-hidden">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                                    <TrendingUp className="h-6 w-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold">Salary Summary</h3>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-white/80">Base Salary</span>
                                    <span className="text-lg font-bold">
                                        {formatCurrency(parseFloat(data.base_salary) || 0)}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-white/80">Deduction</span>
                                    <span className="text-lg font-bold text-red-200">
                                        -{formatCurrency(calculateDeduction())}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-semibold text-white/80">Bonus</span>
                                    <span className="text-lg font-bold text-emerald-200">
                                        +{formatCurrency(data.bonus)}
                                    </span>
                                </div>
                            </div>

                            <div className="pt-6 border-t-2 border-white/20">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold text-white/90">Net Salary</span>
                                    <Sparkles className="h-5 w-5 text-yellow-300" />
                                </div>
                                <div className="text-4xl font-black">
                                    {formatCurrency(calculateNetSalary())}
                                </div>
                            </div>

                            {/* Info Box */}
                            <div className="mt-6 p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                                <div className="flex items-start gap-2">
                                    <FileText className="h-4 w-4 text-white/80 mt-0.5 flex-shrink-0" />
                                    <p className="text-xs text-white/90 leading-relaxed">
                                        Net salary is calculated based on base salary minus deductions for leave days, plus any bonuses.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
