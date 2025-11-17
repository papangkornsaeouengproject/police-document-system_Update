// lib/firebaseUtils.ts
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// ==================== UPLOAD FILE (ใช้ Object URL) ====================

export async function uploadFile(file: File): Promise<string> {
  try {
    // สร้าง Object URL จากไฟล์
    const objectUrl = URL.createObjectURL(file);
    console.log('✅ File ready:', objectUrl);
    return objectUrl;
  } catch (error) {
    console.error('❌ Upload error:', error);
    throw error;
  }
}

// ==================== SAVE DOCUMENT ====================

export async function saveDocument(
  documentName: string,
  documentType: string,
  description: string,
  officer: string,
  officerId: string,
  fileUrl: string,
  fileName: string,
  fileSize: number
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'documents'), {
      documentName,
      documentType,
      description,
      officer,
      officerId,
      fileUrl,
      fileName,
      fileSize,
      status: 'pending',
      uploadedAt: Timestamp.now(),
    });
    console.log('✅ Document saved:', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('❌ Save error:', error);
    throw error;
  }
}

// ==================== GET ALL DOCUMENTS ====================

export async function getAllDocuments() {
  try {
    const q = query(
      collection(db, 'documents'),
      orderBy('uploadedAt', 'desc')
    );
    const snapshot = await getDocs(q);
    const documents: any[] = [];

    snapshot.forEach((doc) => {
      const data = doc.data();
      documents.push({
        id: doc.id,
        ...data,
        uploadedAt: data.uploadedAt?.toDate(),
      });
    });

    return documents;
  } catch (error) {
    console.error('❌ Get documents error:', error);
    return [];
  }
}