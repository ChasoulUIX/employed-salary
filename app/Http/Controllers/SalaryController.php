<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Salary;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SalaryController extends Controller
{
    public function index(): Response
    {
        $salaries = Salary::with('employee')
            ->when(request('period'), function ($q, $period) {
                $q->where('period', $period);
            })
            ->when(request('status'), function ($q, $status) {
                $q->where('status', $status);
            })
            ->when(request('search'), function ($q, $search) {
                $q->whereHas('employee', fn ($e) => $e->where('name', 'like', "%{$search}%"));
            })
            ->orderByDesc('period')
            ->paginate(10)
            ->withQueryString();

        $periods = Salary::select('period')->distinct()->orderByDesc('period')->pluck('period');

        return Inertia::render('salaries/index', [
            'salaries' => $salaries,
            'filters' => request()->only(['period', 'status', 'search']),
            'periods' => $periods,
            'current_period' => now()->format('Y-m'),
        ]);
    }

    public function create(): Response
    {
        $employees = Employee::where('status', 'active')->orderBy('name')->get(['id', 'name', 'employee_code', 'position', 'base_salary']);

        return Inertia::render('salaries/create', [
            'employees' => $employees,
            'default_period' => now()->format('Y-m'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'period' => 'required|regex:/^\d{4}-\d{2}$/',
            'base_salary' => 'required|numeric|min:0',
            'working_days' => 'required|integer|min:1|max:31',
            'leave_days' => 'required|integer|min:0',
            'bonus' => 'nullable|numeric|min:0',
        ]);

        $validated['bonus'] ??= 0;

        $calculation = Salary::calculateNetSalary(
            $validated['base_salary'],
            $validated['working_days'],
            $validated['leave_days'],
            $validated['bonus']
        );

        $validated['deduction'] = $calculation['deduction'];
        $validated['net_salary'] = $calculation['net_salary'];

        Salary::create($validated);

        return redirect()->route('salaries.index')->with('success', 'Salary record created successfully.');
    }

    public function generate(Request $request): RedirectResponse
    {
        $period = $request->validate(['period' => 'required|regex:/^\d{4}-\d{2}$/'])['period'];
        $employees = Employee::where('status', 'active')->get();
        $generated = 0;
        $updated = 0;

        foreach ($employees as $employee) {
            $leaveDays = $employee->approvedLeaveDaysForPeriod($period);

            $calculation = Salary::calculateNetSalary(
                (float) $employee->base_salary,
                22,
                $leaveDays,
                0,
            );

            $existing = Salary::where('employee_id', $employee->id)
                ->where('period', $period)
                ->first();

            if ($existing) {
                $existing->update([
                    'leave_days' => $leaveDays,
                    'deduction' => $calculation['deduction'],
                    'net_salary' => $calculation['net_salary'],
                ]);
                $updated++;
            } else {
                Salary::create([
                    'employee_id' => $employee->id,
                    'period' => $period,
                    'base_salary' => $employee->base_salary,
                    'working_days' => 22,
                    'leave_days' => $leaveDays,
                    'deduction' => $calculation['deduction'],
                    'bonus' => 0,
                    'net_salary' => $calculation['net_salary'],
                    'status' => 'pending',
                ]);
                $generated++;
            }
        }

        return redirect()->route('salaries.index')->with(
            'success',
            "Generated {$generated} new, updated {$updated} existing records for {$period}."
        );
    }

    public function updateStatus(Request $request, Salary $salary): RedirectResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:pending,paid',
        ]);

        $salary->update(['status' => $validated['status']]);

        return redirect()->route('salaries.index')->with('success', 'Salary status updated.');
    }

    public function destroy(Salary $salary): RedirectResponse
    {
        $salary->delete();

        return redirect()->route('salaries.index')->with('success', 'Salary record deleted.');
    }
}
