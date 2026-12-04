import { useTranslations } from 'next-intl';
import { signOut } from '@/libs/auth';

export default function SignOutForm() {
  const t = useTranslations('signOut');
  return (
    <form
      action={async () => {
        'use server';

        await signOut({ redirectTo: '/' });
      }}
    >
      <button type="submit" className="danger-btn">
        {t('button')}
      </button>
    </form>
  );
}
