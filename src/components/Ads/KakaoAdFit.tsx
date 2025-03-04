import { useEffect, useRef, CSSProperties } from "react";

interface KakaoAdFitProps {
    disabled?: boolean; // 광고 비활성화 여부
    marginTop?: number; // 상단 마진 (픽셀 단위)
    marginBottom?: number; // 하단 마진 (픽셀 단위)
}

function KakaoAdFit({ disabled = false, marginTop = 0, marginBottom = 0 }: KakaoAdFitProps) {
    const scriptElementWrapper = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!disabled && scriptElementWrapper.current) {
            const script = document.createElement("script");
            script.setAttribute("src", "https://t1.daumcdn.net/kas/static/ba.min.js");
            scriptElementWrapper.current.appendChild(script);

            return () => {
                const globalAdfit = (window as any).adfit; // TypeScript가 `window.adfit`를 인식하지 못할 수 있어 any로 처리
                if (globalAdfit) globalAdfit.destroy("DAN-erVFUtcOszPjR3HJ");
            };
        }
    }, [disabled]);

    const wrapperStyle: CSSProperties = {
        marginTop: `${marginTop}px`,
        marginBottom: `${marginBottom}px`,
    };

    return (
        <div ref={scriptElementWrapper} style={{...wrapperStyle}}>
            <ins
                className="kakao_ad_area"
                style={{ display: "none" }}
                data-ad-unit={"DAN-aUZVoxA16Vc84V24"}
                data-ad-width={320}
                data-ad-height={100}
            ></ins>
        </div>
    );
}

export default KakaoAdFit;