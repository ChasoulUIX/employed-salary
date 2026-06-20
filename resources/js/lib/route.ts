type RouteParams = Record<string, string | number>;

const routes: Record<string, string | ((params?: RouteParams) => string)> = {
    login: '/login',
    logout: '/logout',
    dashboard: '/',
    'employees.index': '/employees',
    'employees.create': '/employees/create',
    'employees.store': '/employees',
    'employees.edit': (params?: RouteParams) => `/employees/${params?.employee ?? params?.id ?? ''}/edit`,
    'employees.update': (params?: RouteParams) => `/employees/${params?.employee ?? params?.id ?? ''}`,
    'employees.destroy': (params?: RouteParams) => `/employees/${params?.employee ?? params?.id ?? ''}`,
    'salaries.index': '/salaries',
    'salaries.create': '/salaries/create',
    'salaries.store': '/salaries',
    'salaries.generate': '/salaries/generate',
    'salaries.destroy': (params?: RouteParams) => `/salaries/${params?.salary ?? params?.id ?? ''}`,
    'salaries.update-status': (params?: RouteParams) => `/salaries/${params?.salary ?? params?.id ?? ''}/status`,
    'leaves.index': '/leaves',
    'leaves.create': '/leaves/create',
    'leaves.store': '/leaves',
    'leaves.approve': (params?: RouteParams) => `/leaves/${params?.leave ?? params?.id ?? ''}/approve`,
    'leaves.reject': (params?: RouteParams) => `/leaves/${params?.leave ?? params?.id ?? ''}/reject`,
    'leaves.destroy': (params?: RouteParams) => `/leaves/${params?.leave ?? params?.id ?? ''}`,
};

export function route(name: string, params?: RouteParams): string {
    const r = routes[name];
    if (!r) {
        console.error(`Route "${name}" not found. Available:`, Object.keys(routes));
        return '#';
    }
    if (typeof r === 'function') {
        return r(params);
    }
    return r;
}
