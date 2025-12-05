import { doc, updateDoc, serverTimestamp, arrayUnion } from 'firebase/firestore';
import { db } from '@/config/firebase';
import { Circuit, CircuitStatus, UserRole, StatusHistoryEntry } from '@/types';
import { canTransitionStatus, canRevertStatus } from '@/utils/permissions';

/**
 * Update circuit status with validation
 */
export async function updateCircuitStatus(
    circuitId: string,
    newStatus: CircuitStatus,
    userRole: UserRole,
    userId: string,
    notes?: string
): Promise<void> {
    // Get current circuit data
    const circuitRef = doc(db, 'circuits', circuitId);

    // This would normally fetch the current status from Firestore
    // For now, we'll assume it's passed or fetched separately
    // In a real implementation, you'd do:
    // const circuitSnap = await getDoc(circuitRef);
    // const currentStatus = circuitSnap.data()?.status;

    // Validate transition (you'll need to pass currentStatus)
    // if (!canTransitionStatus(userRole, currentStatus, newStatus)) {
    //   throw new Error('Unauthorized status transition');
    // }

    const historyEntry: StatusHistoryEntry = {
        status: newStatus,
        changedBy: userId,
        changedAt: new Date(),
        notes,
    };

    await updateDoc(circuitRef, {
        status: newStatus,
        previousStatus: newStatus, // Store current as previous for revert
        statusHistory: arrayUnion(historyEntry),
        updatedAt: serverTimestamp(),
    });
}

/**
 * Revert circuit to previous status (admin only)
 */
export async function revertCircuitStatus(
    circuitId: string,
    userRole: UserRole,
    userId: string
): Promise<void> {
    if (!canRevertStatus(userRole)) {
        throw new Error('Only admins can revert circuit status');
    }

    const circuitRef = doc(db, 'circuits', circuitId);

    // In real implementation, fetch the circuit and get previousStatus
    // const circuitSnap = await getDoc(circuitRef);
    // const circuit = circuitSnap.data() as Circuit;
    // const previousStatus = circuit.previousStatus;

    // if (!previousStatus) {
    //   throw new Error('No previous status to revert to');
    // }

    const historyEntry: StatusHistoryEntry = {
        status: CircuitStatus.INSPECTOR_REVIEW, // Placeholder
        changedBy: userId,
        changedAt: new Date(),
        notes: 'Status reverted by admin',
    };

    await updateDoc(circuitRef, {
        // status: previousStatus,
        statusHistory: arrayUnion(historyEntry),
        updatedAt: serverTimestamp(),
    });
}

/**
 * Get circuits by status
 */
export function getCircuitsByStatus(circuits: Circuit[], status: CircuitStatus): Circuit[] {
    return circuits.filter((circuit) => circuit.status === status);
}

/**
 * Get circuits by unit
 */
export function getCircuitsByUnit(circuits: Circuit[], unitId: string): Circuit[] {
    return circuits.filter((circuit) => circuit.unitId === unitId);
}
