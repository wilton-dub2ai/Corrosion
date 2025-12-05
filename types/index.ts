// User Roles
export enum UserRole {
    ADMIN = 'admin',
    CLIENT = 'client',
    INSPECTOR = 'inspector',
    NDE_TECH = 'nde_tech',
}

// Circuit Status States
export enum CircuitStatus {
    ASSIGNED = 'assigned',
    NDE_IN_PROGRESS = 'nde_in_progress',
    INSPECTOR_REVIEW = 'inspector_review',
    FINAL_REPORT = 'final_report',
    CLIENT_APPROVED = 'client_approved',
}

// CUI Damage Grades
export enum CUIGrade {
    GRADE_1 = 1, // No damage
    GRADE_2 = 2, // Minor
    GRADE_3 = 3, // Moderate
    GRADE_4 = 4, // Significant
    GRADE_5 = 5, // Severe
}

// Firestore Document Types

export interface User {
    id: string;
    email: string;
    displayName: string;
    role: UserRole;
    assignedProjects: string[]; // Project IDs
    createdAt: Date;
    updatedAt: Date;
}

export interface Project {
    id: string;
    name: string;
    clientName: string;
    location: string;
    startDate: Date;
    endDate?: Date;
    status: 'active' | 'completed' | 'archived';
    settings: ProjectSettings;
    createdBy: string; // User ID
    createdAt: Date;
    updatedAt: Date;
}

export interface ProjectSettings {
    cuiDamageOptions: string[]; // e.g., ["Pitting", "General Corrosion", "Cracking"]
    insulationTypes: string[]; // e.g., ["Mineral Wool", "Fiberglass"]
    simOpsEnabled: boolean;
}

export interface Unit {
    id: string;
    projectId: string;
    name: string; // e.g., "Unit 1", "Reactor A"
    description?: string;
    createdAt: Date;
}

export interface Circuit {
    id: string;
    projectId: string;
    unitId: string;
    name: string; // e.g., "Circuit 101"
    description?: string;
    status: CircuitStatus;
    previousStatus?: CircuitStatus; // For revert functionality
    assignedTeam?: string; // Team name or ID
    photos: PhotoMetadata[];
    statusHistory: StatusHistoryEntry[];
    createdAt: Date;
    updatedAt: Date;
}

export interface StatusHistoryEntry {
    status: CircuitStatus;
    changedBy: string; // User ID
    changedAt: Date;
    notes?: string;
}

export interface InspectionPoint {
    id: string;
    projectId: string;
    unitId: string;
    circuitId: string;
    name: string; // e.g., "Point CUI-102"
    cuiGrade: CUIGrade;
    mitigationRequired: boolean;
    areaStripped: boolean;
    isRepaired: boolean;
    simOpsDelay: boolean;
    insulationType?: string;
    damageType?: string;
    notes?: string;
    photos: PhotoMetadata[];
    inspectedBy: string; // User ID
    inspectedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface PhotoMetadata {
    id: string;
    url: string; // GCS signed URL
    gcsPath: string; // Full GCS path
    caption: string; // Required
    timestamp: Date;
    uploadedBy: string; // User ID
    exifData?: {
        latitude?: number;
        longitude?: number;
        deviceModel?: string;
    };
}

// Dashboard KPIs
export interface DashboardKPIs {
    totalScope: number; // Total inspection points
    areasStripped: number;
    cuiGradeBreakdown: Record<CUIGrade, number>;
    repairProgress: {
        repaired: number;
        pendingRepair: number;
    };
    simOpsImpact: number;
}

// Auth Context Types
export interface AuthUser {
    uid: string;
    email: string | null;
    displayName: string | null;
    role: UserRole;
    assignedProjects: string[];
}

// Form Types
export interface InspectionFormData {
    cuiGrade: CUIGrade;
    mitigationRequired: boolean;
    areaStripped: boolean;
    isRepaired: boolean;
    simOpsDelay: boolean;
    insulationType?: string;
    damageType?: string;
    notes?: string;
    photos: File[];
}
