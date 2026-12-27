// IndexedDB storage helper for academic and learning file attachments

const DB_NAME = 'HibarraSpaceFilesDB';
const STORE_NAME = 'attachments';
const DB_VERSION = 1;

export interface StoredFile {
  id: string;
  parentId: string; // subjectId or topicId
  name: string;
  type: string;
  size: number;
  data: Blob;
  createdAt: string;
}

export const openFileDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('parentId', 'parentId', { unique: false });
      }
    };
  });
};

export const saveFileAttachment = async (parentId: string, file: File): Promise<StoredFile> => {
  const db = await openFileDB();
  const storedFile: StoredFile = {
    id: 'file_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    parentId,
    name: file.name,
    type: file.type || 'application/octet-stream',
    size: file.size,
    data: file,
    createdAt: new Date().toISOString()
  };

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put(storedFile);
    request.onsuccess = () => resolve(storedFile);
    request.onerror = () => reject(request.error);
  });
};

export const getFilesForParent = async (parentId: string): Promise<StoredFile[]> => {
  const db = await openFileDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const index = store.index('parentId');
    const request = index.getAll(parentId);
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
};

export const deleteFileAttachment = async (fileId: string): Promise<void> => {
  const db = await openFileDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(fileId);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
};

export const downloadStoredFile = (file: StoredFile) => {
  const url = URL.createObjectURL(file.data);
  const a = document.createElement('a');
  a.href = url;
  a.download = file.name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
