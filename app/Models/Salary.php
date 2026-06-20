<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['employee_id', 'period', 'base_salary', 'working_days', 'leave_days', 'deduction', 'bonus', 'net_salary', 'status'])]
class Salary extends Model
{
    protected $casts = [
        'base_salary' => 'decimal:2',
        'deduction' => 'decimal:2',
        'bonus' => 'decimal:2',
        'net_salary' => 'decimal:2',
    ];

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public static function calculateNetSalary(float $baseSalary, int $workingDays, int $leaveDays, float $bonus = 0): array
    {
        $dailyRate = $workingDays > 0 ? $baseSalary / $workingDays : 0;
        $deduction = $dailyRate * $leaveDays;
        $netSalary = $baseSalary - $deduction + $bonus;

        return [
            'deduction' => round($deduction, 2),
            'net_salary' => round(max(0, $netSalary), 2),
        ];
    }
}
