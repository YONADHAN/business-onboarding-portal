import { Link } from 'react-router-dom';
import { PageCard } from '@/components/common/PageCard';
import { PATHS } from '@/routes/paths';

const SubmissionSuccessPage = () => (
  <PageCard title="Application submitted">
    <p className="text-sm text-slate-600">
      Thank you. Your application has been submitted for review. We will notify you once it has been checked.
    </p>
    <Link
      to={PATHS.BUSINESS_APPLICATION}
      className="mt-6 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
    >
      View application
    </Link>
  </PageCard>
);

export default SubmissionSuccessPage;
