import { useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function CurrencyDetailPage() {
  const { code } = useParams();

  return <PageHeader title={code.toUpperCase()} subtitle={`route /currency/${code}`} />;
}
