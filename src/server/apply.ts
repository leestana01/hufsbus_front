import axiosInstance from "./axiosInstance";

export const getPresignedUrl = async (
  type: string,
  extension: string,
  byteSize: number
) => {
  return (await axiosInstance.post("api/s3/presigned-url/image", {
    type,
    extension,
    byteSize,
  })).data;
};

export const uploadImageByPresignedUrl = async (
    presignedUrl: string,
    imageFile: File
) => {
    return await fetch(presignedUrl, {
        method: "PUT",
        headers: {
            "Content-Type": imageFile.type
        },
        body: imageFile
    });
}

export const submitAd = async (type: string, payload: any) => {
  const endpoint =
    type === "kakao" ? "/api/ads/kakao/submit" : "/api/ads/web/submit";
  return (await axiosInstance.post(endpoint, payload)).data;
};