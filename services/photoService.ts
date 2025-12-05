import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '@/config/firebase';
import imageCompression from 'browser-image-compression';
import { PhotoMetadata } from '@/types';

/**
 * Compress image before upload
 */
async function compressImage(file: File): Promise<File> {
    const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
    };

    try {
        return await imageCompression(file, options);
    } catch (error) {
        console.error('Error compressing image:', error);
        return file; // Return original if compression fails
    }
}

/**
 * Upload photo to Firebase Storage with caption
 */
export async function uploadPhoto(
    file: File,
    caption: string,
    projectId: string,
    circuitId: string,
    userId: string,
    onProgress?: (progress: number) => void
): Promise<PhotoMetadata> {
    if (!caption || caption.trim().length === 0) {
        throw new Error('Photo caption is required');
    }

    // Compress image
    const compressedFile = await compressImage(file);

    // Generate unique filename
    const timestamp = Date.now();
    const filename = `${timestamp}_${file.name}`;
    const storagePath = `projects/${projectId}/circuits/${circuitId}/${filename}`;

    // Create storage reference
    const storageRef = ref(storage, storagePath);

    // Upload file
    const uploadTask = uploadBytesResumable(storageRef, compressedFile);

    return new Promise((resolve, reject) => {
        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                onProgress?.(progress);
            },
            (error) => {
                console.error('Upload error:', error);
                reject(error);
            },
            async () => {
                // Upload completed successfully
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

                const photoMetadata: PhotoMetadata = {
                    id: `photo_${timestamp}`,
                    url: downloadURL,
                    gcsPath: storagePath,
                    caption: caption.trim(),
                    timestamp: new Date(),
                    uploadedBy: userId,
                };

                resolve(photoMetadata);
            }
        );
    });
}

/**
 * Upload multiple photos with captions
 */
export async function uploadMultiplePhotos(
    files: File[],
    captions: string[],
    projectId: string,
    circuitId: string,
    userId: string,
    onProgress?: (fileIndex: number, progress: number) => void
): Promise<PhotoMetadata[]> {
    if (files.length !== captions.length) {
        throw new Error('Number of files and captions must match');
    }

    const uploadPromises = files.map((file, index) =>
        uploadPhoto(
            file,
            captions[index],
            projectId,
            circuitId,
            userId,
            (progress) => onProgress?.(index, progress)
        )
    );

    return Promise.all(uploadPromises);
}

/**
 * Queue photo upload for offline mode
 * This would integrate with a service worker or IndexedDB queue
 */
export function queuePhotoUpload(
    file: File,
    caption: string,
    projectId: string,
    circuitId: string,
    userId: string
): void {
    // Store in IndexedDB or service worker cache
    // Implementation would depend on your offline strategy
    console.log('Queuing photo for upload when online:', {
        file: file.name,
        caption,
        projectId,
        circuitId,
    });
}
