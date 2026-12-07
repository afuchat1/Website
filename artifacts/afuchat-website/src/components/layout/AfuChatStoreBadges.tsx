const APP_STORE_BADGE = '/assets/app_store_badge.png';
const GOOGLE_PLAY_BADGE = '/assets/google_play_badge.png';
const AFUCHAT_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.afuchat.mobile';

interface AfuChatStoreBadgesProps {
  className?: string;
  showGooglePlay?: boolean;
  showAppStoreComingSoon?: boolean;
}

export default function AfuChatStoreBadges({
  className = '',
  showGooglePlay = true,
  showAppStoreComingSoon = false,
}: AfuChatStoreBadgesProps) {
  return (
    <div className={`flex flex-wrap items-start gap-3 ${className}`}>
      {showGooglePlay && (
        <a
          href={AFUCHAT_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get AfuChat on Google Play"
          className="inline-flex rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
        >
          <img
            src={GOOGLE_PLAY_BADGE}
            alt="Get it on Google Play"
            width={384}
            height={115}
            className="h-10 w-auto"
            loading="lazy"
            decoding="async"
          />
        </a>
      )}
      {showAppStoreComingSoon && (
        <div
          role="group"
          aria-label="AfuChat on the App Store, coming soon"
          className="flex flex-col items-start gap-1"
        >
          <img
            src={APP_STORE_BADGE}
            alt="Download on the App Store"
            width={384}
            height={115}
            className="h-10 w-auto"
            loading="lazy"
            decoding="async"
          />
          <span className="text-[10px] font-semibold uppercase tracking-widest text-white/55">
            Coming soon
          </span>
        </div>
      )}
    </div>
  );
}
