import { UserRole, CircuitStatus } from '@/types';

/**
 * State machine for circuit status transitions
 * Defines which roles can transition from one status to another
 */
const STATUS_TRANSITIONS: Record<
    CircuitStatus,
    Partial<Record<CircuitStatus, UserRole[]>>
> = {
    [CircuitStatus.ASSIGNED]: {
        [CircuitStatus.NDE_IN_PROGRESS]: [UserRole.NDE_TECH, UserRole.ADMIN],
    },
    [CircuitStatus.NDE_IN_PROGRESS]: {
        [CircuitStatus.INSPECTOR_REVIEW]: [UserRole.NDE_TECH, UserRole.ADMIN],
    },
    [CircuitStatus.INSPECTOR_REVIEW]: {
        [CircuitStatus.FINAL_REPORT]: [UserRole.INSPECTOR, UserRole.ADMIN],
    },
    [CircuitStatus.FINAL_REPORT]: {
        [CircuitStatus.CLIENT_APPROVED]: [UserRole.ADMIN],
    },
    [CircuitStatus.CLIENT_APPROVED]: {
        // Terminal state - no transitions allowed
    },
};

/**
 * Check if a user can transition a circuit from one status to another
 */
export function canTransitionStatus(
    userRole: UserRole,
    currentStatus: CircuitStatus,
    newStatus: CircuitStatus
): boolean {
    const allowedTransitions = STATUS_TRANSITIONS[currentStatus];
    if (!allowedTransitions) return false;

    const allowedRoles = allowedTransitions[newStatus];
    if (!allowedRoles) return false;

    return allowedRoles.includes(userRole);
}

/**
 * Check if a user can revert a circuit status (admin only)
 */
export function canRevertStatus(userRole: UserRole): boolean {
    return userRole === UserRole.ADMIN;
}

/**
 * Check if a user can edit project settings
 */
export function canEditProject(userRole: UserRole): boolean {
    return userRole === UserRole.ADMIN;
}

/**
 * Check if a user can manage other users
 */
export function canManageUsers(userRole: UserRole): boolean {
    return userRole === UserRole.ADMIN;
}

/**
 * Check if a user can create/edit inspection points
 */
export function canEditInspectionPoint(userRole: UserRole): boolean {
    return [UserRole.NDE_TECH, UserRole.INSPECTOR, UserRole.ADMIN].includes(userRole);
}

/**
 * Check if a user can view a specific section
 */
export function canViewSection(userRole: UserRole, section: string): boolean {
    const sectionPermissions: Record<string, UserRole[]> = {
        dashboard: [UserRole.ADMIN, UserRole.CLIENT, UserRole.INSPECTOR, UserRole.NDE_TECH],
        circuits: [UserRole.ADMIN, UserRole.INSPECTOR, UserRole.NDE_TECH],
        inspections: [UserRole.ADMIN, UserRole.INSPECTOR, UserRole.NDE_TECH],
        reports: [UserRole.ADMIN, UserRole.CLIENT, UserRole.INSPECTOR],
        settings: [UserRole.ADMIN],
        users: [UserRole.ADMIN],
    };

    const allowedRoles = sectionPermissions[section];
    return allowedRoles ? allowedRoles.includes(userRole) : false;
}

/**
 * Get all possible next statuses for a given current status and user role
 */
export function getAvailableTransitions(
    userRole: UserRole,
    currentStatus: CircuitStatus
): CircuitStatus[] {
    const allowedTransitions = STATUS_TRANSITIONS[currentStatus];
    if (!allowedTransitions) return [];

    return Object.entries(allowedTransitions)
        .filter(([_, roles]) => roles.includes(userRole))
        .map(([status]) => status as CircuitStatus);
}
