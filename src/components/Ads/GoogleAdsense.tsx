import { useEffect } from 'react'

const GoogleAdsense = () => {
  useEffect(() => {
    const pushAd = () => {
      try {
        const adsbygoogle = (window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || [];
        // console.log({ adsbygoogle })
        adsbygoogle.push({})
      } catch (e) {
        console.error(e)
      }
    }

    let interval = setInterval(() => {
      // Check if Adsense script is loaded every 300ms
      if ((window as unknown as { adsbygoogle: unknown[] }).adsbygoogle || []) {
        pushAd()
        // clear the interval once the ad is pushed so that function isn't called indefinitely
        clearInterval(interval)
      }
    }, 300)

    return () => {
      clearInterval(interval)
    }
  }, [])
  return (
    <ins
      className='adsbygoogle'
      style={{ display: 'block' }}
      data-ad-client='ca-pub-371813526244778'
      data-ad-slot='2835973980'
      data-ad-format='auto'
      data-full-width-responsive='true'
    ></ins>
  )
}

export default GoogleAdsense