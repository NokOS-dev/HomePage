import { NoteDetail, noteMetadata, noteParams } from '../../../note-detail';

export const dynamicParams = false;

export function generateStaticParams() {
  return noteParams();
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return noteMetadata('ko', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <NoteDetail locale="ko" slug={(await params).slug} />;
}
