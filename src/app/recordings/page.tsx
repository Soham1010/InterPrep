'use client';

import { useState, useEffect } from 'react';
import { Play, Trash2, Video, Calendar } from 'lucide-react';
import { getRecordings, deleteRecording } from '@/lib/box';
import { RecordingMetadata } from '@/lib/box';
import styles from './page.module.css';

export default function RecordingsPage() {
  const [selectedRecording, setSelectedRecording] = useState<RecordingMetadata | null>(null);
  const [recordings, setRecordings] = useState<RecordingMetadata[]>([]);

  useEffect(() => {
    setRecordings(getRecordings());
  }, []);

  const handleDelete = (id: string) => {
    deleteRecording(id);
    setRecordings(getRecordings());
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${String(secs).padStart(2, '0')}`;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>My Recordings</h1>
          <p>View and manage your interview practice recordings</p>
        </div>

        {recordings.length === 0 ? (
          <div className={styles.empty}>
            <Video size={48} strokeWidth={1} />
            <h2>No recordings yet</h2>
            <p>Start practicing to see your recordings here</p>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.grid}>
              {recordings.map((recording) => (
                <div key={recording.id} className={styles.card}>
                  <div className={styles.cardThumbnail}>
                    <div className={styles.thumbnailPlaceholder}>
                      <Play size={32} />
                    </div>
                    <span className={styles.duration}>{formatDuration(recording.duration)}</span>
                  </div>
                  <div className={styles.cardContent}>
                    <p className={styles.questionPreview}>{recording.questionText}</p>
                    <div className={styles.meta}>
                      <span className={styles.metaItem}>
                        <Calendar size={14} />
                        {formatDate(recording.date)}
                      </span>
                    </div>
                    <div className={styles.cardActions}>
                      <button onClick={() => setSelectedRecording(recording)} className={styles.playButton}>
                        <Play size={16} />
                        Watch
                      </button>
                      <button onClick={() => handleDelete(recording.id)} className={styles.deleteButton}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {selectedRecording && (
          <div className={styles.modal} onClick={() => setSelectedRecording(null)}>
            <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button className={styles.closeButton} onClick={() => setSelectedRecording(null)}>×</button>
              <h3>{selectedRecording.questionText}</h3>
              {selectedRecording.videoUrl ? (
                <video src={selectedRecording.videoUrl} className={styles.video} controls autoPlay />
              ) : (
                <div className={styles.empty}>
                  <p>No video URL available for this recording.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}