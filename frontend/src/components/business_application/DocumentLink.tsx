import { getButtonClasses } from '@/components/common/button.styles';

interface DocumentLinkProps {
  url: string;
  fileName: string;
}

export const DocumentLink = ({ url, fileName }: DocumentLinkProps) => (
  <a
    href={url}
    target="_blank"
    rel="noreferrer"
    aria-label={`View ${fileName} in a new tab`}
    className={getButtonClasses('ghost')}
  >
    View
  </a>
);
