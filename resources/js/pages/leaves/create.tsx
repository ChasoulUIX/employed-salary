import { Head, useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/Layout';
import type { PageProps } from '@/types';
import { type FormEvent } from 'react';
import { route } from '@/lib/route';
import { ArrowLeft, Calendar, Save, User, Clock, FileText, Sparkles } from 'lucide-react';

export default function LeavesCreate() {
    const { employees, errors } = usePage<PageProps>().props as any;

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

    const leaveTypes = [
        { value: 'annual', label: 'Annual Leave', color: 'blue', description: 'Vacation and personal time off' },
        { value: 'sick', label: 'Sick Leave', color: 'purple', description: 'Medical and health-related absence' },
        { value: 'personal', label: 'Personal Leave', color: 'pink', description: 'Personal matters and emergencies' },
        { value: 'unpaid', label: 'Unpaid Leave', color: 'slate', description: 'Leave without pay' },
    ];

    return (
        <Layout title="Create Leave Request">
            <Head title="Create Leave Request" />

            <div className="mx-auto max-w-3xl animate-fade-in-up">
                {/* Header */}
                <div className="mb-8 flex items-center gap-4">
                    <button
                        onClick={() => window.history.back()}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-white border-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </button>
                    <div>
                        <h2 className="text-3xl font-black text-slate-900">New Leave Request</h2>
                        <p className="text-slate-600">Submit a leave request for an employee</p>
                    </div>
                </div>

                {/* Form Card */}
                <div className="rounded-3xl bg-white p-8 shadow-2xl border border-slate-200/50 relative overflow-hidden">
                    {/* Decorative gradient */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <div className="relative">
                        {/* Icon Header */}
                        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-200">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 shadow-xl shadow-amber-500/30">
                                <Calendar className="h-8 w-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900">Leave Details</h3>
                                <p className="text-slate-600 text-sm">Fill in the information below</p>
                            </div>
                        </div>

                        <form onSubmit={submit} className="space-y-6">
                            {/* Employee Selection */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                    <User className="h-4 w-4 text-amber-500" />
                                    Employee <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={data.employee_id}
                                    onChange={(e) => setData('employee_id', e.target.value)}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-amber-500 focus:bg-white transition-all"
                                    required
                                >
                                    <option value="">Select an employee...</option>
                                    {employees.map((employee: any) => (
                                        <option key={employee.id} value={employee.id}>
                                            {employee.employee_code} - {employee.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.employee_id && (
                                    <p className="mt-2 text-xs text-red-600 font-semibold">{errors.employee_id}</p>
                                )}
                            </div>

                            {/* Leave Type Selection */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                                    <Sparkles className="h-4 w-4 text-amber-500" />
                                    Leave Type <span className="text-red-500">*</span>
                                </label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {leaveTypes.map((type) => (
                                        <label
                                            key={type.value}
                                            className={`relative flex items-start gap-3 rounded-2xl border-2 p-4 cursor-pointer transition-all hover:shadow-md ${
                                                data.type === type.value
                                                    ? 'border-amber-500 bg-amber-50 shadow-md'
                                                    : 'border-slate-200 bg-slate-50/50 hover:border-slate-300'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="type"
                                                value={type.value}
                                                checked={data.type === type.value}
                                                onChange={(e) => setData('type', e.target.value)}
                                                className="mt-1 h-4 w-4 text-amber-500 focus:ring-amber-500"
                                                required
                                            />
                                            <div className="flex-1">
                                                <div className="text-sm font-bold text-slate-900">{type.label}</div>
                                                <div className="text-xs text-slate-600 mt-1">{type.description}</div>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {errors.type && (
                                    <p className="mt-2 text-xs text-red-600 font-semibold">{errors.type}</p>
                                )}
                            </div>

                            {/* Date Range */}
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-orange-500" />
                                    Leave Duration
                                </h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            Start Date <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-amber-500 focus:bg-white transition-all"
                                            required
                                        />
                                        {errors.start_date && (
                                            <p className="mt-2 text-xs text-red-600 font-semibold">{errors.start_date}</p>
                                        )}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-slate-700 mb-2">
                                            End Date <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-amber-500 focus:bg-white transition-all"
                                            required
                                        />
                                        {errors.end_date && (
                                            <p className="mt-2 text-xs text-red-600 font-semibold">{errors.end_date}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Reason */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                    <FileText className="h-4 w-4 text-orange-500" />
                                    Reason (Optional)
                                </label>
                                <textarea
                                    value={data.reason}
                                    onChange={(e) => setData('reason', e.target.value)}
                                    rows={4}
                                    className="block w-full rounded-xl border-2 border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm font-medium focus:border-amber-500 focus:bg-white transition-all resize-none"
                                    placeholder="Provide a reason for this leave request..."
                                />
                                {errors.reason && (
                                    <p className="mt-2 text-xs text-red-600 font-semibold">{errors.reason}</p>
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
                                    className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-amber-500/30 hover:shadow-2xl hover:shadow-amber-500/50 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <Save className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                    {processing ? 'Submitting...' : 'Submit Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
