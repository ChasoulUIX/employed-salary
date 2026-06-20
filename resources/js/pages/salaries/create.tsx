import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Employee } from '@/types';
import { type FormEvent, useState } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, DollarSign, Save, Calculator } from 'lucide-react';

type CreateProps = {
    employees: Employee[];
    default_period: string;
};

export default function Create() {
    const { employees, default_period, errors } = usePage<PageProps<CreateProps>>().props;

    const { data, setData, post, processing } = useForm({
        employee_id: '',
        period: default_period,
        base_salary: '',
        working_days: '22',
        leave_days: '0',
        bonus: '0',
    });

    const [calculated, setCalculated] = useState({ deduction: 0, net_salary: 0 });

    const handleEmployeeChange = (employeeId: string) => {
        setData('employee_id', employeeId);
        const employee = employees.find((e) => e.id === parseInt(employeeId));
        if (employee) {
            setData('base_salary', employee.base_salary.toString());
        }
    };

    const handleCalculation = () => {
        const baseSalary = parseFloat(data.base_salary) || 0;
        const workingDays = parseInt(data.working_days) || 22;
        const leaveDays = parseInt(data.leave_days) || 0;
        const bonus = parseFloat(data.bonus) || 0;

        const dailyRate = workingDays > 0 ? baseSalary / workingDays : 0;
        const deduction = dailyRate * leaveDays;
        const netSalary = baseSalary - deduction + bonus;

        setCalculated({
            deduction: Math.round(deduction),
            net_salary: Math.round(Math.max(0, netSalary)),
        });
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('salaries.store'));
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <Layout title="Add Salary Record">
            <Head title="Add Salary Record" />

            <div className="mx-auto max-w-2xl animate-fade-in-up">
                <button onClick={() => window.history.back()} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Salaries
                </button>

                <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg">
                            <DollarSign className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">New Salary Record</h3>
                            <p className="text-sm text-slate-500">Create a salary record for an employee</p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">Employee <span className="text-red-400">*</span></label>
                            <select
                                value={data.employee_id}
                                onChange={(e) => handleEmployeeChange(e.target.value)}
                                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                required
                            >
                                <option value="">Select Employee</option>
                                {employees.map((employee) => (
                                    <option key={employee.id} value={employee.id}>
                                        {employee.employee_code} - {employee.name} ({employee.position})
                                    </option>
                                ))}
                            </select>
                            {errors.employee_id && <p className="text-xs text-red-500 font-medium">{errors.employee_id}</p>}
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Period (YYYY-MM) <span className="text-red-400">*</span></label>
                                <input
                                    type="text"
                                    value={data.period}
                                    onChange={(e) => setData('period', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    placeholder="2024-06"
                                    required
                                    pattern="\d{4}-\d{2}"
                                />
                                {errors.period && <p className="text-xs text-red-500 font-medium">{errors.period}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Base Salary <span className="text-red-400">*</span></label>
                                <input
                                    type="number"
                                    value={data.base_salary}
                                    onChange={(e) => setData('base_salary', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    required
                                    min="0"
                                />
                                {errors.base_salary && <p className="text-xs text-red-500 font-medium">{errors.base_salary}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Working Days <span className="text-red-400">*</span></label>
                                <input
                                    type="number"
                                    value={data.working_days}
                                    onChange={(e) => setData('working_days', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    required
                                    min="1"
                                    max="31"
                                />
                                {errors.working_days && <p className="text-xs text-red-500 font-medium">{errors.working_days}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Leave Days <span className="text-red-400">*</span></label>
                                <input
                                    type="number"
                                    value={data.leave_days}
                                    onChange={(e) => setData('leave_days', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    required
                                    min="0"
                                />
                                {errors.leave_days && <p className="text-xs text-red-500 font-medium">{errors.leave_days}</p>}
                            </div>

                            <div className="sm:col-span-2 space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Bonus</label>
                                <input
                                    type="number"
                                    value={data.bonus}
                                    onChange={(e) => setData('bonus', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    min="0"
                                />
                                {errors.bonus && <p className="text-xs text-red-500 font-medium">{errors.bonus}</p>}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCalculation}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all"
                        >
                            <Calculator className="h-5 w-5" />
                            Calculate Salary
                        </button>

                        {calculated.net_salary > 0 && (
                            <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 p-6 border-2 border-indigo-100">
                                <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
                                    <DollarSign className="h-5 w-5 text-indigo-600" />
                                    Salary Breakdown
                                </h4>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Base Salary:</span>
                                        <span className="font-semibold text-slate-900">{formatCurrency(parseFloat(data.base_salary) || 0)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Deduction:</span>
                                        <span className="font-semibold text-red-600">-{formatCurrency(calculated.deduction)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Bonus:</span>
                                        <span className="font-semibold text-emerald-600">+{formatCurrency(parseFloat(data.bonus) || 0)}</span>
                                    </div>
                                    <div className="mt-4 flex justify-between border-t-2 border-indigo-200 pt-4">
                                        <span className="text-base font-bold text-slate-900">Net Salary:</span>
                                        <span className="text-xl font-bold gradient-text">{formatCurrency(calculated.net_salary)}</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                            <button type="button" onClick={() => window.history.back()} className="rounded-xl border-2 border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
                                Cancel
                            </button>
                            <button type="submit" disabled={processing} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 disabled:opacity-50 transition-all">
                                <Save className="h-5 w-5" />
                                {processing ? 'Creating...' : 'Create Salary Record'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
