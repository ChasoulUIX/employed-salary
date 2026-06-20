<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Leave;
use App\Models\Salary;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalEmployees = Employee::count();
        $activeEmployees = Employee::where('status', 'active')->count();
        $totalPendingLeaves = Leave::where('status', 'pending')->count();

        $monthlyPeriod = now()->format('Y-m');
        $monthlyPayroll = Salary::where('period', $monthlyPeriod)->sum('net_salary');

        $departmentCounts = Employee::selectRaw('department, count(*) as total')
            ->where('status', 'active')
            ->groupBy('department')
            ->get();

        $monthlySalaryTrend = Salary::selectRaw('period, sum(net_salary) as total')
            ->groupBy('period')
            ->orderBy('period')
            ->limit(12)
            ->get();

        $recentLeaves = Leave::with('employee')
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('dashboard/index', [
            'stats' => [
                'total_employees' => $totalEmployees,
                'active_employees' => $activeEmployees,
                'pending_leaves' => $totalPendingLeaves,
                'monthly_payroll' => (float) $monthlyPayroll,
                'monthly_period' => $monthlyPeriod,
            ],
            'department_counts' => $departmentCounts,
            'monthly_salary_trend' => $monthlySalaryTrend,
            'recent_leaves' => $recentLeaves,
        ]);
    }
}
