import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps, Employee } from '@/types';
import { type FormEvent } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, Calendar, Save } from 'lucide-react';

type CreateProps = { employees: Employee[] };

export default function Create() {
    const { employees, errors } = usePage<PageProps<CreateProps>>().props;

    const { data, setData, post, processing } = useForm({
        employee_id: '',
        type: 'annual',
        start_date: '',
        end_date: '',
        reason: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post(route('leaves.store'));
    };

    return (
        <Layout title="Add Leave Request">
            <Head title="Add Leave Request" />

            <div className="mx-auto max-w-2xl animate-fade-in-up">
                <button onClick={() => window.history.back()} className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
                    <ArrowLeft className="h-4 w-4" />
                    Back to Leaves
                </button>

                <div className="rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-100">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 shadow-lg">
                            <Calendar className="h-7 w-7 text-white" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">New Leave Request</h3>
                            <p className="text-sm text-slate-500">Submit a leave request for an employee</p>
                        </div>
                    </div>

                    <form onSubmit={submit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">Employee <span className="text-red-400">*</span></label>
                            <select
                                value={data.employee_id}
                                onChange={(e) => setData('employee_id', e.target.value)}
                                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                required
                            >
                                <option value="">Select Employee</option>
                                {employees.map((employee) => (
                                    <option key={employee.id} value={employee.id}>
                                        {employee.employee_code} - {employee.name}
                                    </option>
                                ))}
                            </select>
                            {errors.employee_id && <p className="text-xs text-red-500 font-medium">{errors.employee_id}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">Leave Type <span className="text-red-400">*</span></label>
                            <select
                                value={data.type}
                                onChange={(e) => setData('type', e.target.value as 'annual' | 'sick' | 'personal' | 'unpaid')}
                                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                required
                            >
                                <option value="annual">Annual Leave</option>
                                <option value="sick">Sick Leave</option>
                                <option value="personal">Personal Leave</option>
                                <option value="unpaid">Unpaid Leave</option>
                            </select>
                            {errors.type && <p className="text-xs text-red-500 font-medium">{errors.type}</p>}
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">Start Date <span className="text-red-400">*</span></label>
                                <input
                                    type="date"
                                    value={data.start_date}
                                    onChange={(e) => setData('start_date', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    required
                                />
                                {errors.start_date && <p className="text-xs text-red-500 font-medium">{errors.start_date}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-semibold text-slate-700">End Date <span className="text-red-400">*</span></label>
                                <input
                                    type="date"
                                    value={data.end_date}
                                    onChange={(e) => setData('end_date', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500"
                                    required
                                />
                                {errors.end_date && <p className="text-xs text-red-500 font-medium">{errors.end_date}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-slate-700">Reason</label>
                            <textarea
                                value={data.reason}
                                onChange={(e) => setData('reason', e.target.value)}
                                rows={4}
                                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3.5 text-sm focus:border-indigo-500 resize-none"
                                placeholder="Optional: Add a reason for the leave request..."
                            />
                            {errors.reason && <p className="text-xs text-red-500 font-medium">{errors.reason}</p>}
                        </div>

                        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                            <button type="button" onClick={() => window.history.back()} className="rounded-xl border-2 border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-all">
                                Cancel
                            </button>
                            <button type="submit" disabled={processing} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/30 hover:shadow-xl hover:shadow-amber-500/40 disabled:opacity-50 transition-all">
                                <Save className="h-5 w-5" />
                                {processing ? 'Creating...' : 'Create Leave Request'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Layout>
    );
}
