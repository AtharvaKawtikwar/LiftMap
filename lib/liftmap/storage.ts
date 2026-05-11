import { requireSupabaseClient } from '@/lib/supabase/client';

async function uploadBlobToBucket(bucket: 'workout-photos' | 'share-cards', path: string, blob: Blob, contentType = 'image/png') {
  const supabase = requireSupabaseClient();
  const { error } = await supabase.storage.from(bucket).upload(path, blob, {
    contentType,
    upsert: true,
  });

  if (error) {
    throw error;
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
}

export function uploadShareCard(userId: string, sessionId: string, blob: Blob) {
  return uploadBlobToBucket('share-cards', `${userId}/${sessionId}/share-card.png`, blob, 'image/png');
}
