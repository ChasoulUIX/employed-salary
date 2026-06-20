<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['employee_code', 'name', 'email', 'phone', 'position', 'department', 'base_salary', 'hire_date', 'status'])]
class Employee extends Model
{
    use HasFactory;

    protected $casts = [
        'base_salary' => 'decimal:2',
        'hire_date' => 'date',
    ];

    public static function generateNextCode(): string
    {
        $last = self::orderByDesc('id')->value('employee_code');

        if ($last && preg_match('/EMP(\d+)/', $last, $matches)) {
            $nextNum = (int) $matches[1] + 1;
        } else {
            $nextNum = 1;
        }

        return 'EMP'.str_pad((string) $nextNum, 4, '0', STR_PAD_LEFT);
    }

    public function leaves(): HasMany
    {
        return $this->hasMany(Leave::class);
    }

    public function salaries(): HasMany
    {
        return $this->hasMany(Salary::class);
    }

    public function approvedLeaveDaysForPeriod(string $period): int
    {
        $periodStart = \Carbon\Carbon::parse($period . '-01')->startOfMonth();
        $periodEnd = $periodStart->copy()->endOfMonth();

        $leaves = $this->leaves()
            ->where('status', 'approved')
            ->where('start_date', '<=', $periodEnd)
            ->where('end_date', '>=', $periodStart)
            ->get();

        $totalDays = 0;

        foreach ($leaves as $leave) {
            $leaveStart = \Carbon\Carbon::parse($leave->start_date)->startOfDay();
            $leaveEnd = \Carbon\Carbon::parse($leave->end_date)->startOfDay();

            $intersectStart = $leaveStart->greaterThan($periodStart) ? $leaveStart : $periodStart;
            $intersectEnd = $leaveEnd->lessThan($periodEnd) ? $leaveEnd : $periodEnd;

            $days = (int) $intersectStart->diffInDays($intersectEnd) + 1;
            $totalDays += max(0, $days);
        }

        return $totalDays;
    }
}
