import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
  Image,
} from 'react-native';
import { Audio } from 'expo-av';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ProjectsStackParamList } from '@presentation/navigation/types';
import { ThemedView, ThemedText, ThemedButton } from '@presentation/components/themed';
import { useTheme } from '@infrastructure/theme';
import { useTranslation } from 'react-i18next';
import { AnswerService } from '@domain/services/AnswerService';
import { MultimediaService } from '@domain/services/MultimediaService';
import { Answer } from '@domain/models/Answer';
import { Multimedia } from '@domain/models/Multimedia';
import { MediaType } from '@domain/types/enums';

type Props = NativeStackScreenProps<ProjectsStackParamList, 'AnswerDetail'>;

export const AnswerDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { projectId, questionId, answerId } = route.params;
  const { theme } = useTheme();
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [eventDate, setEventDate] = useState<Date | null>(null);
  const [loading, setLoading] = useState(false);
  const [existingAnswer, setExistingAnswer] = useState<Answer | null>(null);
  const [showAudioModal, setShowAudioModal] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [hasAudioPermission, setHasAudioPermission] = useState(false);
  const [mediaAttachments, setMediaAttachments] = useState<Multimedia[]>([]);
  const [showTitleModal, setShowTitleModal] = useState(false);
  const [pendingMediaTitle, setPendingMediaTitle] = useState('');
  const [pendingMediaUri, setPendingMediaUri] = useState<string | null>(null);
  const [pendingMediaType, setPendingMediaType] = useState<MediaType | null>(null);
  const [pendingMediaDuration, setPendingMediaDuration] = useState<number | undefined>();
  const [viewingMedia, setViewingMedia] = useState<Multimedia | null>(null);
  const [audioSound, setAudioSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioPosition, setAudioPosition] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  useEffect(() => {
    loadAnswer();
    requestAudioPermission();
  }, [answerId, questionId]);

  const requestAudioPermission = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      setHasAudioPermission(status === 'granted');
    } catch (error) {
      console.error('Error requesting audio permission:', error);
    }
  };

  const loadAnswer = async () => {
    try {
      const answerService = new AnswerService();
      const multimediaService = new MultimediaService();
      
      console.log('[AnswerDetailScreen] Looking for existing answer for question:', questionId);
      const answer = await answerService.getAnswerByQuestion(questionId);
      if (answer) {
        setExistingAnswer(answer);
        setText(answer.text || '');
        setAuthor(answer.author || '');
        setEventDate(answer.eventDate || null);
        console.log('[AnswerDetailScreen] Existing answer found:', answer);
        
        // Load media attachments
        const media = await multimediaService.getMediaByAnswer(answer.id);
        setMediaAttachments(media);
        console.log('[AnswerDetailScreen] Loaded media attachments:', media.length);
      } else {
        console.log('[AnswerDetailScreen] No existing answer found, creating new');
      }
    } catch (error) {
      console.error('[AnswerDetailScreen] Error loading answer:', error);
    }
  };

  const handleSave = async () => {
    if (!text.trim()) {
      Alert.alert(t('answers.error'), t('answers.textRequired'));
      return;
    }

    setLoading(true);
    try {
      const answerService = new AnswerService();

      if (existingAnswer) {
        // Update existing answer
        console.log('[AnswerDetailScreen] Updating answer:', existingAnswer.id);
        await answerService.updateAnswer(existingAnswer.id, {
          text: text.trim(),
          author: author.trim() || undefined,
          eventDate: eventDate || undefined,
        });
        console.log('[AnswerDetailScreen] Answer updated successfully');
        Alert.alert(t('answers.success'), t('answers.updated'), [
          { text: t('common.ok'), onPress: () => navigation.goBack() },
        ]);
      } else {
        // Create new answer
        console.log('[AnswerDetailScreen] Creating new answer for question:', questionId);
        const result = await answerService.createAnswer({
          projectId,
          questionId,
          text: text.trim(),
          author: author.trim() || undefined,
          eventDate: eventDate || undefined,
        });
        console.log('[AnswerDetailScreen] Answer created successfully:', result);
        Alert.alert(t('answers.success'), t('answers.created'), [
          { text: t('common.ok'), onPress: () => navigation.goBack() },
        ]);
      }
    } catch (error) {
      console.error('[AnswerDetailScreen] Error saving answer:', error);
      Alert.alert(t('answers.error'), t('answers.saveFailed'));
    } finally {
      setLoading(false);
    }
  };

  const handleAddPhoto = async () => {
    // Ensure we have an answer ID to attach media to
    if (!existingAnswer) {
      Alert.alert(
        t('answers.saveFirst'),
        t('answers.saveBeforeAddingMedia'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { 
            text: t('common.save'), 
            onPress: async () => {
              await handleSave();
              // After save, try again (existingAnswer will be set)
            }
          },
        ]
      );
      return;
    }

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          t('answers.permissionRequired'),
          t('answers.photoPermissionMessage')
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        // Show title modal before saving
        setPendingMediaUri(result.assets[0].uri);
        setPendingMediaType(MediaType.PHOTO);
        setPendingMediaDuration(undefined);
        setPendingMediaTitle('');
        setShowTitleModal(true);
      }
    } catch (error) {
      console.error('[AnswerDetailScreen] Error adding photo:', error);
      Alert.alert(t('answers.error'), t('answers.photoAddFailed'));
    }
  };

  const startRecording = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );

      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);

      // Update duration every second
      const interval = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      recording.setOnRecordingStatusUpdate((status) => {
        if (!status.isRecording) {
          clearInterval(interval);
        }
      });
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert(t('answers.error'), t('answers.recordingFailed'));
    }
  };

  const stopRecording = async () => {
    if (!recording || !existingAnswer) return;

    try {
      setIsRecording(false);
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      
      if (uri) {
        // Show title modal before saving
        setPendingMediaUri(uri);
        setPendingMediaType(MediaType.AUDIO);
        setPendingMediaDuration(recordingDuration);
        setPendingMediaTitle('');
        setRecording(null);
        setRecordingDuration(0);
        setShowAudioModal(false);
        setShowTitleModal(true);
      }
    } catch (error) {
      console.error('Failed to stop recording:', error);
      Alert.alert(t('answers.error'), t('answers.recordingStopFailed'));
    }
  };

  const cancelRecording = async () => {
    if (recording) {
      try {
        await recording.stopAndUnloadAsync();
      } catch (error) {
        console.error('Error canceling recording:', error);
      }
    }
    setRecording(null);
    setIsRecording(false);
    setRecordingDuration(0);
    setShowAudioModal(false);
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAddVideo = async () => {
    if (!existingAnswer) {
      Alert.alert(
        t('answers.saveFirst'),
        t('answers.saveBeforeAddingMedia'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { 
            text: t('common.save'), 
            onPress: async () => {
              await handleSave();
            }
          },
        ]
      );
      return;
    }

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          t('answers.permissionRequired'),
          t('answers.videoPermissionMessage')
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Videos,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const duration = result.assets[0].duration ? Math.round(result.assets[0].duration / 1000) : undefined;
        // Show title modal before saving
        setPendingMediaUri(result.assets[0].uri);
        setPendingMediaType(MediaType.VIDEO);
        setPendingMediaDuration(duration);
        setPendingMediaTitle('');
        setShowTitleModal(true);
      }
    } catch (error) {
      console.error('[AnswerDetailScreen] Error adding video:', error);
      Alert.alert(t('answers.error'), t('answers.videoAddFailed'));
    }
  };

  const handleAddAudio = async () => {
    if (!existingAnswer) {
      Alert.alert(
        t('answers.saveFirst'),
        t('answers.saveBeforeAddingMedia'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { 
            text: t('common.save'), 
            onPress: async () => {
              await handleSave();
            }
          },
        ]
      );
      return;
    }

    if (!hasAudioPermission) {
      Alert.alert(
        t('answers.audioPermissionRequired'),
        t('answers.audioPermissionMessage'),
        [
          { text: t('common.cancel'), style: 'cancel' },
          { text: t('common.ok'), onPress: requestAudioPermission },
        ]
      );
      return;
    }
    setShowAudioModal(true);
  };

  const handleDeleteMedia = async (mediaId: string) => {
    Alert.alert(
      t('answers.deleteMedia'),
      t('answers.deleteMediaConfirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            try {
              const multimediaService = new MultimediaService();
              await multimediaService.deleteMedia(mediaId);
              setMediaAttachments(mediaAttachments.filter(m => m.id !== mediaId));
              console.log('[AnswerDetailScreen] Media deleted:', mediaId);
            } catch (error) {
              console.error('[AnswerDetailScreen] Error deleting media:', error);
              Alert.alert(t('answers.error'), t('answers.deleteMediaFailed'));
            }
          },
        },
      ]
    );
  };

  const handleSavePendingMedia = async () => {
    if (!existingAnswer || !pendingMediaUri || !pendingMediaType) return;

    try {
      const multimediaService = new MultimediaService();
      const media = await multimediaService.saveMedia(
        existingAnswer.id,
        pendingMediaUri,
        pendingMediaType,
        pendingMediaDuration,
        pendingMediaTitle.trim() || undefined
      );
      setMediaAttachments([...mediaAttachments, media]);
      console.log('[AnswerDetailScreen] Media added with title:', media.id, media.title);
      
      // Reset pending state
      setPendingMediaUri(null);
      setPendingMediaType(null);
      setPendingMediaDuration(undefined);
      setPendingMediaTitle('');
      setShowTitleModal(false);
    } catch (error) {
      console.error('[AnswerDetailScreen] Error saving media:', error);
      Alert.alert(t('answers.error'), t('answers.mediaSaveFailed'));
    }
  };

  const handleViewMedia = async (media: Multimedia) => {
    setViewingMedia(media);
    
    // If audio, start playback
    if (media.type === MediaType.AUDIO) {
      try {
        // Set audio mode for playback
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });

        const { sound } = await Audio.Sound.createAsync(
          { uri: media.path },
          { shouldPlay: false },
          (status) => {
            if (status.isLoaded) {
              setAudioDuration(status.durationMillis || 0);
              setAudioPosition(status.positionMillis || 0);
              setIsPlaying(status.isPlaying);
              
              if (status.didJustFinish) {
                setIsPlaying(false);
                setAudioPosition(0);
              }
            }
          }
        );
        
        setAudioSound(sound);
        
        // Get initial duration
        const status = await sound.getStatusAsync();
        if (status.isLoaded) {
          setAudioDuration(status.durationMillis || 0);
        }
      } catch (error) {
        console.error('[AnswerDetailScreen] Error playing audio:', error);
        Alert.alert(t('answers.error'), t('answers.audioPlayFailed'));
      }
    }
  };

  const handleCloseMediaViewer = async () => {
    // Stop audio if playing
    if (audioSound) {
      await audioSound.stopAsync();
      await audioSound.unloadAsync();
      setAudioSound(null);
      setIsPlaying(false);
      setAudioPosition(0);
      setAudioDuration(0);
    }
    setViewingMedia(null);
  };

  const toggleAudioPlayback = async () => {
    if (!audioSound) return;

    try {
      if (isPlaying) {
        await audioSound.pauseAsync();
        setIsPlaying(false);
      } else {
        await audioSound.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('[AnswerDetailScreen] Error toggling playback:', error);
    }
  };

  const renderMediaPreview = (media: Multimedia) => {
    return (
      <TouchableOpacity 
        key={media.id} 
        style={[styles.mediaPreview, { backgroundColor: theme.colors.card }]}
        onPress={() => handleViewMedia(media)}
      >
        {media.type === MediaType.PHOTO && (
          <Image source={{ uri: media.path }} style={styles.mediaImage} />
        )}
        {media.type === MediaType.VIDEO && (
          <View style={styles.mediaVideo}>
            <ThemedText size="sm">📹 Video</ThemedText>
            {media.duration && (
              <ThemedText size="xs" variant="secondary">
                {formatDuration(media.duration)}
              </ThemedText>
            )}
          </View>
        )}
        {media.type === MediaType.AUDIO && (
          <View style={styles.mediaAudio}>
            <ThemedText size="sm">🎤 Audio</ThemedText>
            {media.duration && (
              <ThemedText size="xs" variant="secondary">
                {formatDuration(media.duration)}
              </ThemedText>
            )}
          </View>
        )}
        {media.title && (
          <ThemedText size="xs" variant="secondary" style={styles.mediaTitle} numberOfLines={1}>
            {media.title}
          </ThemedText>
        )}
        <TouchableOpacity
          style={[styles.deleteMediaButton, { backgroundColor: theme.colors.error }]}
          onPress={(e) => {
            e.stopPropagation();
            handleDeleteMedia(media.id);
          }}
        >
          <ThemedText size="xs" style={{ color: '#FFFFFF' }}>✕</ThemedText>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Question preview */}
        <View style={[styles.questionCard, { backgroundColor: theme.colors.card }]}>
          <ThemedText size="xs" variant="secondary" style={styles.questionLabel}>
            {t('answers.question')}
          </ThemedText>
          <ThemedText size="md" weight="medium">
            {/* TODO: Load actual question text */}
            ¿Cuál es tu primer recuerdo de infancia?
          </ThemedText>
        </View>

        {/* Answer text input */}
        <View style={styles.formSection}>
          <ThemedText size="md" weight="semibold" style={styles.label}>
            {t('answers.yourAnswer')} *
          </ThemedText>
          <TextInput
            style={[
              styles.textInput,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            value={text}
            onChangeText={setText}
            placeholder={t('answers.answerPlaceholder')}
            placeholderTextColor={theme.colors.textTertiary}
            multiline
            numberOfLines={8}
            textAlignVertical="top"
          />
        </View>

        {/* Optional fields */}
        <View style={styles.formSection}>
          <ThemedText size="md" weight="semibold" style={styles.label}>
            {t('answers.author')} ({t('common.optional')})
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                color: theme.colors.text,
                borderColor: theme.colors.border,
              },
            ]}
            value={author}
            onChangeText={setAuthor}
            placeholder={t('answers.authorPlaceholder')}
            placeholderTextColor={theme.colors.textTertiary}
          />
        </View>

        <View style={styles.formSection}>
          <ThemedText size="md" weight="semibold" style={styles.label}>
            {t('answers.eventDate')} ({t('common.optional')})
          </ThemedText>
          <TouchableOpacity
            style={[
              styles.input,
              {
                backgroundColor: theme.colors.card,
                borderColor: theme.colors.border,
                justifyContent: 'center',
              },
            ]}
            onPress={() => {
              // TODO: Implement date picker
              Alert.alert(t('common.comingSoon'), t('answers.datePickerComingSoon'));
            }}
          >
            <ThemedText variant={eventDate ? 'primary' : 'tertiary'}>
              {eventDate ? eventDate.toLocaleDateString() : t('answers.selectDate')}
            </ThemedText>
          </TouchableOpacity>
        </View>

        {/* Multimedia section */}
        <View style={styles.formSection}>
          <ThemedText size="md" weight="semibold" style={styles.label}>
            {t('answers.attachMedia')} ({t('common.optional')})
          </ThemedText>
          <View style={styles.mediaButtons}>
            <TouchableOpacity
              style={[styles.mediaButton, { backgroundColor: theme.colors.card }]}
              onPress={handleAddPhoto}
            >
              <ThemedText size="xxl">📷</ThemedText>
              <ThemedText size="xs" variant="secondary">
                {t('answers.photo')}
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.mediaButton, { backgroundColor: theme.colors.card }]}
              onPress={handleAddVideo}
            >
              <ThemedText size="xxl">🎥</ThemedText>
              <ThemedText size="xs" variant="secondary">
                {t('answers.video')}
              </ThemedText>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.mediaButton, { backgroundColor: theme.colors.card }]}
              onPress={handleAddAudio}
            >
              <ThemedText size="xxl">🎤</ThemedText>
              <ThemedText size="xs" variant="secondary">
                {t('answers.audio')}
              </ThemedText>
            </TouchableOpacity>
          </View>
          
          {/* Media previews */}
          {mediaAttachments.length > 0 && (
            <View style={styles.mediaPreviews}>
              {mediaAttachments.map(renderMediaPreview)}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Footer with save button */}
      <View style={[styles.footer, { backgroundColor: theme.colors.card }]}>
        <ThemedButton
          title={existingAnswer ? t('common.save') : t('answers.saveAnswer')}
          onPress={handleSave}
          loading={loading}
          disabled={!text.trim() || loading}
          fullWidth
        />
      </View>

      {/* Audio Recording Modal */}
      <Modal
        visible={showAudioModal}
        transparent
        animationType="fade"
        onRequestClose={cancelRecording}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
            <ThemedText size="xl" weight="bold" style={styles.modalTitle}>
              {t('answers.audioRecording')}
            </ThemedText>

            <View style={styles.recordingContainer}>
              <View
                style={[
                  styles.recordingIndicator,
                  { backgroundColor: isRecording ? theme.colors.error : theme.colors.border },
                ]}
              >
                <ThemedText size="xxl">🎤</ThemedText>
              </View>

              <ThemedText size="xxl" weight="bold" style={styles.duration}>
                {formatDuration(recordingDuration)}
              </ThemedText>

              {isRecording && (
                <ThemedText variant="secondary" style={styles.recordingHint}>
                  {t('answers.recordingInProgress')}
                </ThemedText>
              )}
            </View>

            <View style={styles.modalButtons}>
              <ThemedButton
                title={t('common.cancel')}
                onPress={cancelRecording}
                variant="outline"
                style={styles.modalButton}
              />
              {!isRecording ? (
                <ThemedButton
                  title={t('answers.startRecording')}
                  onPress={startRecording}
                  variant="primary"
                  style={styles.modalButton}
                />
              ) : (
                <ThemedButton
                  title={t('answers.stopRecording')}
                  onPress={stopRecording}
                  variant="primary"
                  style={styles.modalButton}
                />
              )}
            </View>

            <ThemedText size="sm" variant="secondary" style={styles.modalNote}>
              {t('answers.transcriptionNote')}
            </ThemedText>
          </View>
        </View>
      </Modal>

      {/* Title Input Modal */}
      <Modal
        visible={showTitleModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowTitleModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: theme.colors.card }]}>
            <ThemedText size="xl" weight="bold" style={styles.modalTitle}>
              {t('answers.addMediaTitle')}
            </ThemedText>

            <ThemedText size="sm" variant="secondary" style={{ marginBottom: 16 }}>
              {t('answers.mediaTitleOptional')}
            </ThemedText>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.background,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                  marginBottom: 20,
                },
              ]}
              value={pendingMediaTitle}
              onChangeText={setPendingMediaTitle}
              placeholder={t('answers.mediaTitlePlaceholder')}
              placeholderTextColor={theme.colors.textTertiary}
              maxLength={50}
            />

            <View style={styles.modalButtons}>
              <ThemedButton
                title={t('common.cancel')}
                onPress={() => {
                  setPendingMediaUri(null);
                  setPendingMediaType(null);
                  setPendingMediaTitle('');
                  setShowTitleModal(false);
                }}
                variant="outline"
                style={styles.modalButton}
              />
              <ThemedButton
                title={t('common.save')}
                onPress={handleSavePendingMedia}
                style={styles.modalButton}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* Media Viewer Modal */}
      <Modal
        visible={viewingMedia !== null}
        transparent
        animationType="fade"
        onRequestClose={handleCloseMediaViewer}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.mediaViewerContent, { backgroundColor: theme.colors.card }]}>
            {viewingMedia && (
              <>
                <View style={styles.mediaViewerHeader}>
                  <ThemedText size="lg" weight="semibold" numberOfLines={1} style={{ flex: 1 }}>
                    {viewingMedia.title || t(`answers.${viewingMedia.type}`)}
                  </ThemedText>
                  <TouchableOpacity onPress={handleCloseMediaViewer}>
                    <ThemedText size="xxl">✕</ThemedText>
                  </TouchableOpacity>
                </View>

                {viewingMedia.type === MediaType.PHOTO && (
                  <Image 
                    source={{ uri: viewingMedia.path }} 
                    style={styles.fullImage}
                    resizeMode="contain"
                  />
                )}

                {viewingMedia.type === MediaType.VIDEO && (
                  <View style={styles.videoPlaceholder}>
                    <ThemedText size="xl">📹</ThemedText>
                    <ThemedText size="md" style={{ marginTop: 12 }}>
                      {t('answers.videoPreviewComingSoon')}
                    </ThemedText>
                    {viewingMedia.duration && (
                      <ThemedText size="sm" variant="secondary" style={{ marginTop: 8 }}>
                        {t('answers.duration')}: {formatDuration(viewingMedia.duration)}
                      </ThemedText>
                    )}
                  </View>
                )}

                {viewingMedia.type === MediaType.AUDIO && (
                  <View style={styles.audioPlayer}>
                    <ThemedText size="xxl" style={{ marginBottom: 20 }}>🎤</ThemedText>
                    
                    {/* Time display */}
                    <View style={styles.audioTimeContainer}>
                      <ThemedText size="sm" variant="secondary">
                        {formatDuration(Math.floor(audioPosition / 1000))}
                      </ThemedText>
                      <ThemedText size="sm" variant="secondary">
                        {formatDuration(Math.floor(audioDuration / 1000))}
                      </ThemedText>
                    </View>

                    {/* Progress bar */}
                    <View style={[styles.audioProgressBar, { backgroundColor: theme.colors.border }]}>
                      <View
                        style={[
                          styles.audioProgressFill,
                          {
                            backgroundColor: theme.colors.primary,
                            width: `${audioDuration > 0 ? (audioPosition / audioDuration) * 100 : 0}%`,
                          },
                        ]}
                      />
                    </View>

                    {/* Play/Pause button */}
                    <TouchableOpacity
                      style={[styles.playButton, { backgroundColor: theme.colors.primary }]}
                      onPress={toggleAudioPlayback}
                    >
                      <ThemedText size="xl" style={{ color: '#FFFFFF' }}>
                        {isPlaying ? '⏸' : '▶'}
                      </ThemedText>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 100,
  },
  questionCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  questionLabel: {
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  formSection: {
    marginBottom: 24,
  },
  label: {
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 150,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  mediaButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  mediaButton: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  mediaPreviews: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  mediaPreview: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  mediaVideo: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  mediaAudio: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  mediaTitle: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    right: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    color: '#FFFFFF',
    padding: 4,
    borderRadius: 4,
    fontSize: 10,
  },
  deleteMediaButton: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  modalTitle: {
    textAlign: 'center',
    marginBottom: 24,
  },
  recordingContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  recordingIndicator: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  duration: {
    marginBottom: 8,
  },
  recordingHint: {
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  modalButton: {
    flex: 1,
  },
  modalNote: {
    textAlign: 'center',
    lineHeight: 20,
  },
  mediaViewerContent: {
    width: '90%',
    maxWidth: 600,
    maxHeight: '80%',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  mediaViewerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  fullImage: {
    width: '100%',
    height: 400,
    borderRadius: 12,
  },
  videoPlaceholder: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  audioPlayer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 40,
  },
  audioTimeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  audioProgressBar: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    marginBottom: 30,
    overflow: 'hidden',
  },
  audioProgressFill: {
    height: '100%',
    borderRadius: 3,
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
