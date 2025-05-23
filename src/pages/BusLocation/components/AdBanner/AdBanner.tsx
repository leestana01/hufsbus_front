import React, { useEffect, useState } from "react";
import { AdBannerContainer, AdImage } from "./AdBanner.styled";
import axiosInstance from "../../../../server/axiosInstance";

interface Ad {
  src: string;
  url: string;
}

const AdBanner: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);

  // 광고 데이터를 GET 요청으로 가져옴
  useEffect(() => {
    axiosInstance
      .get("https://ijw2zbodym3i7d5lcxfs6inlgi0ltdvw.lambda-url.ap-northeast-2.on.aws/")
      .then((response) => {
        setAds(response.data);
      })
      .catch((error) => {
        console.error("Error fetching ads:", error);
      });
  }, []);

  useEffect(() => {
    if (ads.length === 0) return;

    const intervalId = setInterval(() => {
      setCurrentAdIndex((prevIndex) => (prevIndex + 1) % ads.length);
    }, 6000);

    return () => clearInterval(intervalId);
  }, [ads]);

  const handleClick = () => {
    const currentAd = ads[currentAdIndex];
    if (currentAd?.url) {
      window.open(currentAd.url, "_blank");
    }
  };

  return (
    <AdBannerContainer onClick={handleClick}>
      {ads.map((ad, index) => (
        <AdImage
          key={ad.src}
          src={ad.src}
          alt="광고 배너"
          active={index === currentAdIndex}
        />
      ))}
    </AdBannerContainer>
  );
};

export default AdBanner;
