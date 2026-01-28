// app/api/images/route.ts
import { NextResponse } from "next/server";
import {
  GetObjectCommand,
  ListObjectsV2Command,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

type ResponseData = {
  urls: string[];
};

const s3 = new S3Client({
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.NEXT_PUBLIC_AWS_SECRET_ACCESS_KEY!,
  },
  region: process.env.NEXT_PUBLIC_AWS_REGION,
});

export async function getCarShowImages(): Promise<ResponseData> {
  try {
    const command = new ListObjectsV2Command({
      Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME!,
      Prefix: "Images/Carousel",
    });
    const response = await s3.send(command);

    if (!response.Contents || response.Contents.length === 0) {
      throw new Error("No images found in S3 bucket");
    }

    const responseContents = response.Contents;
    console.log("S3 Bucket Contents:", responseContents);
    const urls: string[] = await Promise.all(
      responseContents.map(async (item) => {
        const getObjectParams = {
          Bucket: process.env.NEXT_PUBLIC_AWS_S3_BUCKET_NAME!,
          Key: item.Key!,
        };
        const url = await getSignedUrl(
          s3,
          new GetObjectCommand(getObjectParams),
          { expiresIn: 3600 },
        );
        return url;
      }),
    );

    return { urls };
  } catch (error) {
    console.error("Error fetching image from S3:", error);
    return { urls: [] };
  }
}
