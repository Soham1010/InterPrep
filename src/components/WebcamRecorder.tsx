'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Webcam from 'react-webcam';
import RecordButton from './RecordButton';
import Timer from './Timer';
import { Upload, RefreshCw, X } from 'lucide-react';
import { uploadToBox } from '@/lib/box';
import { useTranscription } from '@/hooks/useTranscription';
import AIReview from './AIReview';
import styles from './WebcamRecorder.module.css';

interface WebcamRecorderProps {
  questionId: string;
  questionText: string;
  onUploadComplete?: () => void;
}

const MAX_DURATION = 300;

export default function WebcamRecorder({ questionId, questionText, onUploadComplete }: WebcamRecorderProps) {
  const webcamRef = useRef<Webcam>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const stopRecordingRef = useRef<(() => void) | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [streamActive, setStreamActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [permissionError, setPermissionError] = useState<string | null>(null);

  const { transcript, startListening, stopListening, isSupported } = useTranscription();

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording) {
      timerRef.current = setInterval(() => {
        setSeconds(s => {
          if (s >= MAX_DURATION) {
            stopRecordingRef.current?.();
            return s;
          }
          return s + 1;
        });
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRecording]);

  const startRecording = useCallback(() => {
    const stream = webcamRef.current?.stream;
    if (!stream) return;

    try {
      const options = { mimeType: 'video/webm;codecs=vp9' };
      const mediaRecorder = new MediaRecorder(stream, options as MediaRecorderOptions);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlob(blob);
        setRecordedUrl(URL.createObjectURL(blob));
      };

      mediaRecorder.start(1000);
      setIsRecording(true);
      setSeconds(0);
      setPermissionError(null);
      startListening();
    } catch (error) {
      console.error('Error starting recording:', error);
      setPermissionError('Failed to start recording. Please try again.');
    }
  }, [startListening]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      stopListening();
    }
  }, [stopListening]);

  useEffect(() => {
    stopRecordingRef.current = stopRecording;
  }, [stopRecording]);

  const discardRecording = useCallback(() => {
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
    }
    setRecordedBlob(null);
    setRecordedUrl(null);
    setSeconds(0);
  }, [recordedUrl]);

  const handleUpload = async () => {
    if (!recordedBlob) return;

    setIsUploading(true);
    try {
      const fileName = `interview_${questionId}_${Date.now()}.webm`;
      await uploadToBox(recordedBlob, fileName, {
        questionId,
        questionText,
        date: new Date().toISOString(),
        duration: seconds
      });
      discardRecording();
      onUploadComplete?.();
    } catch (error) {
      console.error('Error uploading:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.webcamWrapper}>
        <Webcam
          ref={webcamRef}
          className={styles.webcam}
          mirrored
          onLoadedMetadata={() => setStreamActive(true)}
          onUserMediaError={() => setPermissionError('Camera access denied. Please allow camera access in your browser settings.')}
        />
        {!streamActive && !permissionError && (
          <div className={styles.loading}>Starting camera...</div>
        )}
        {permissionError && (
          <div className={styles.error}>
            <X size={24} />
            <p>{permissionError}</p>
          </div>
        )}
      </div>

      <div className={styles.controls}>
        <div className={styles.timerContainer}>
          <Timer seconds={seconds} isRunning={isRecording} />
        </div>

        <div className={styles.buttons}>
          <RecordButton
            isRecording={isRecording}
            onRecord={startRecording}
            onStop={stopRecording}
            disabled={!streamActive}
          />
        </div>

        {recordedUrl && (
          <div className={styles.review}>
            <video src={recordedUrl} className={styles.preview} controls />
            <div className={styles.reviewButtons}>
              <button className={styles.secondaryButton} onClick={discardRecording}>
                <RefreshCw size={18} />
                Discard
              </button>
              <button
                className={styles.primaryButton}
                onClick={handleUpload}
                disabled={isUploading}
              >
                <Upload size={18} />
                {isUploading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
            {isSupported && (
              <AIReview transcript={transcript} questionText={questionText} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}