export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
};

export type Auth = {
    user: User;
};

export type Employee = {
    id: number;
    employee_code: string;
    name: string;
    email: string;
    phone: string | null;
    position: string;
    department: string;
    base_salary: number;
    hire_date: string;
    status: 'active' | 'inactive';
    created_at: string;
};

export type Leave = {
    id: number;
    employee_id: number;
    employee: Employee | null;
    type: 'annual' | 'sick' | 'personal' | 'unpaid';
    start_date: string;
    end_date: string;
    total_days: number;
    reason: string | null;
    status: 'pending' | 'approved' | 'rejected';
    created_at: string;
};

export type Salary = {
    id: number;
    employee_id: number;
    employee: Employee | null;
    period: string;
    base_salary: number;
    working_days: number;
    leave_days: number;
    deduction: number;
    bonus: number;
    net_salary: number;
    status: 'pending' | 'paid';
    created_at: string;
};

export type PageProps<T = Record<string, unknown>> = {
    auth: Auth;
    name: string;
    flash: {
        success?: string;
        error?: string;
    };
} & T;

export type PaginatedData<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
    links: { url: string | null; label: string; active: boolean }[];
};

export type Stats = {
    total_employees: number;
    active_employees: number;
    pending_leaves: number;
    monthly_payroll: number;
    monthly_period: string;
};
