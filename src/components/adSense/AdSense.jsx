
import { useEffect, useRef } from "react";

// Общая загрузка скрипта для всех экземпляров компонента
let adsenseScriptPromise = null;

const loadAdSenseScript = () => {
  if (adsenseScriptPromise) {
    return adsenseScriptPromise;
  }

  adsenseScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.async = true;
    script.src =
      "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9812490620304947";
    script.crossOrigin = "anonymous";

    script.onload = resolve;

    script.onerror = () => {
      adsenseScriptPromise = null;
      reject(new Error("Failed to load Google AdSense script"));
    };

    document.head.appendChild(script);
  });

  return adsenseScriptPromise;
};

const AdSense = () => {
  const adRef = useRef(null);

  useEffect(() => {
    const adElement = adRef.current;

    if (!adElement) {
      return;
    }

    loadAdSenseScript()
      .then(() => {
        if (
          adElement.dataset.adsbygoogleStatus ||
          adElement.dataset.adsensePushStarted
        ) {
          return;
        }

        // Не допускаем повторный вызов для этого элемента
        adElement.dataset.adsensePushStarted = "true";

        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (error) {
          console.error("AdSense initialization error:", error);
        }
      })
      .catch((error) => {
        console.error("AdSense script loading error:", error);
      });
  }, []);

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client="ca-pub-9812490620304947"
      data-ad-slot="8030303314"
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
};

export default AdSense;