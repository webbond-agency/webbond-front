import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Link } from '@/i18n/navigation';

const Logo = ({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <Link
      href="/#hero"
      onClick={onClick}
      aria-label="WebBond"
      className={cn('shrink-0', className)}
    >
      <Image
        src="/webbond-logo.png"
        alt="WebBond"
        width={1000}
        height={118}
        priority
        sizes="200px"
        className="h-[15px] sm:h-[18px] xl:h-[21px] w-auto"
      />
    </Link>
  );
};

export default Logo;
