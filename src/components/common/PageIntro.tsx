import { Container } from '@/components/layout/Container.tsx'

export function PageIntro({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="border-b border-line bg-paper">
      <Container className="py-12">
        <h1 className="text-3xl font-semibold text-sea sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-body">{intro}</p>
      </Container>
    </div>
  )
}
