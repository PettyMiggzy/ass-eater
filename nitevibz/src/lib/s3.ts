import { S3Client } from '@aws-sdk/client-s3'

// Points at self-hosted MinIO. forcePathStyle is required: MinIO has no
// bucket.subdomain DNS, it serves http://host:9000/<bucket>/<key>.
export const s3 = new S3Client({
  endpoint: process.env.S3_ENDPOINT ?? 'http://localhost:9000',
  region: process.env.S3_REGION ?? 'us-east-1',
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY ?? '',
    secretAccessKey: process.env.S3_SECRET_KEY ?? '',
  },
})

export const S3_BUCKET = process.env.S3_BUCKET ?? 'nitevibz-media'
