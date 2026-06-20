import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Employee } from '@/types';
import { type FormEvent } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, User, Save } from 'lucide-react';

type EditProps = { employee: Employee };

export default function Edit() {
    const { employee, errors } = usePage<PageProps<EditProps>>().props;

    const { data, setData, put, processing } = useForm({
        name: employee.name,
        email: employee.email,
        phone: employee.phone || '',
        position: employee.position,
        department: employee.department,
        base_salary: employee.base_salary.toString(),
        hire_date: employee.hire_date.split('T')[0],
        status: employee.status,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        put(route('employees.update', { id: employee.id }));
    };

    return (
        <Layout title="Edit Employee">
            <Head title="Edit Employee" />

            <div className="mx-auto max-w-2xl animate-fade-in-up">
                <button onClick={() => window.history.back()} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Employees
                </button>

                <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg">
                            <User className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Edit Employee</h3>
                            <p className="text-sm text-slate-500">Updating: <span className="font-semibold text-indigo-600">{employee.name}</span></p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Employee Code</label>
                                <div className="flex h-12 items-center rounded-xl bg-slate-50 border-2 border-slate-100 px-4 text-sm font-bold text-indigo-600">
                                    {employee.employee_code}
                                </div>
                            </div>

                            <InputField label="Name" value={data.name} onChange={(v) => setData('name', v)} error={errors.name} required />
                            <InputField label="Email" type="email" value={data.email} onChange={(v) => setData('email', v)} error={errors.email} required />
                            <InputField label="Phone" value={data.phone} onChange={(v) => setData('phone', v)} error={errors.phone} />
                            <InputField label="Position" value={data.position} onChange={(v) => setData('position', v)} error={errors.position} required />
                            <InputField label="Department" value={data.department} onChange={(v) => setData('department', v)} error={errors.department} required />
                            <InputField label="Base Salary" type="number" value={data.base_salary} onChange={(v) => setData('base_salary', v)} error={errors.base_salary} required min="0" />
                            <InputField label="Hire Date" type="date" value={data.hire_date} onChange={(v) => setData('hire_date', v)} error={errors.hire_date} required />

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Status</label>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value as 'active' | 'inactive')}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                                {errors.status && <p className="text-xs text-red-500">{errors.status}</p>}
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                            <button type="button" onClick={() => window.history.back()} className="rounded-xl border-2 border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
                                Cancel
                            </button>
                            <button type="submit" disabled={processing} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 disabled:opacity-50 transition-all">
                                <Save className="h-5 w-5" />
                                {processing ? 'Updating...' : 'Update Employee'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}

function InputField({ label, type = 'text', value, onChange, error, required, min }: {
    label: string; type?: string; value: string; onChange: (v: string) => void; error?: string; required?: boolean; min?: string;
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">{label} {required && <span className="text-red-400">*</span>}</label>
            <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 focus:border-indigo-500"
                required={required} min={min} />
            {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
        </div>
    );
}
