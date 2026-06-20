<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\Leave;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LeaveController extends Controller
{
    public function index(): Response
    {
        $leaves = Leave::with('employee')
            ->when(request('status'), function ($q, $status) {
                $q->where('status', $status);
            })
            ->when(request('type'), function ($q, $type) {
                $q->where('type', $type);
            })
            ->when(request('search'), function ($q, $search) {
                $q->whereHas('employee', fn ($e) => $e->where('name', 'like', "%{$search}%"));
            })
            ->latest()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('leaves/index', [
            'leaves' => $leaves,
            'filters' => request()->only(['status', 'type', 'search']),
        ]);
    }

    public function create(): Response
    {
        $employees = Employee::where('status', 'active')->orderBy('name')->get(['id', 'name', 'employee_code']);

        return Inertia::render('leaves/create', [
            'employees' => $employees,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'employee_id' => 'required|exists:employees,id',
            'type' => 'required|in:annual,sick,personal,unpaid',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'reason' => 'nullable|string',
        ]);

        $start = \Carbon\Carbon::parse($validated['start_date']);
        $end = \Carbon\Carbon::parse($validated['end_date']);
        $validated['total_days'] = $start->diffInDays($end) + 1;

        Leave::create($validated);

        return redirect()->route('leaves.index')->with('success', 'Leave request created successfully.');
    }

    public function approve(Leave $leave): RedirectResponse
    {
        $leave->update(['status' => 'approved']);

        return redirect()->route('leaves.index')->with('success', 'Leave approved.');
    }

    public function reject(Leave $leave): RedirectResponse
    {
        $leave->update(['status' => 'rejected']);

        return redirect()->route('leaves.index')->with('success', 'Leave rejected.');
    }

    public function destroy(Leave $leave): RedirectResponse
    {
        $leave->delete();

        return redirect()->route('leaves.index')->with('success', 'Leave record deleted.');
    }
}
