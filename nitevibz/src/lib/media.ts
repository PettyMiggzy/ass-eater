import { GetObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { s3, S3_BUCKET } from './s3'

// The bucket is private; every image the browser sees is a short-lived signed URL.
// Only call this for media the viewer is allowed to see (approved listing photos).
// Locked PPV media must go through the unlock check, never straight here.
export async function signedMediaUrl(key: string, ttlSeconds = 300) {
  try {
    return await getSignedUrl(s3, new GetObjectCommand({ Bucket: S3_BUCKET, Key: key }), { expiresIn: ttlSeconds })
  } catch {
    return null // a storage hiccup should drop the photo, not the whole feed
  }
}
