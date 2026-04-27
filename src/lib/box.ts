const CLIENT_ID = process.env.NEXT_PUBLIC_BOX_CLIENT_ID;
const CLIENT_SECRET = process.env.BOX_CLIENT_SECRET;

export interface RecordingMetadata {
  id: string;
  questionId: string;
  questionText: string;
  date: string;
  duration: number;
  fileName?: string;
  boxFileId?: string;
  videoUrl?: string;
}

const RECORDINGS_KEY = 'interprep_recordings';

export function getRecordings(): RecordingMetadata[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(RECORDINGS_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveRecording(metadata: RecordingMetadata): void {
  const recordings = getRecordings();
  recordings.push(metadata);
  localStorage.setItem(RECORDINGS_KEY, JSON.stringify(recordings));
}

export function deleteRecording(id: string): void {
  const recordings = getRecordings();
  const filtered = recordings.filter(r => r.id !== id);
  localStorage.setItem(RECORDINGS_KEY, JSON.stringify(filtered));
}

export async function uploadToBox(
  file: Blob,
  fileName: string,
  metadata: Omit<RecordingMetadata, 'id' | 'boxFileId' | 'fileName'>
): Promise<RecordingMetadata> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('fileName', fileName);

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to upload to Box');
  }

  const data = await response.json();

  const recordingMetadata: RecordingMetadata = {
    ...metadata,
    id: `recording-${Date.now()}`,
    fileName,
    boxFileId: data.boxFileId,
    videoUrl: data.videoUrl
  };

  // We still save the metadata locally so you can see your history on the UI
  saveRecording(recordingMetadata);

  console.log(`Successfully uploaded to Box with ID: ${data.boxFileId}`);

  return recordingMetadata;
}

export function isBoxConfigured(): boolean {
  return !!CLIENT_ID;
}