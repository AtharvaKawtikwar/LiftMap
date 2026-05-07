import { requireSupabaseClient } from '@/lib/supabase';

async function uploadUriToBucket(bucket: 'workout-photos' | 'share-cards', path: string, uri: string) {
  const supabase = requireSupabaseClient();
  const response = await fetch(uri);
  const fileBody = await response.arrayBuffer();
  const extension = uri.split('.').pop()?.toLowerCase() ?? 'jpg';
  const contentType = extension === 'png' ? 'image/png' : 'image/jpeg';

  const { error } = await supabase.storage.from(bucket).upload(path, fileBody, {
    contentType,
    upsert: true,
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export function uploadWorkoutPhoto(userId: string, sessionId: string, uri: string) {
  return uploadUriToBucket('workout-photos', `${userId}/${sessionId}/photo.jpg`, uri);
}

export function uploadShareCard(userId: string, sessionId: string, uri: string) {
  return uploadUriToBucket('share-cards', `${userId}/${sessionId}/share-card.jpg`, uri);
}
