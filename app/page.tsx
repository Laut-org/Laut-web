import NextImage from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Component() {
  return (
    <div className="min-h-screen bg-white text-laut-dark-green">
      {/* Header */}
      <header className="flex items-center justify-start px-8 py-6 gap-12">
        <div className="text-2xl font-bold tracking-tight">LAÜT.</div>
        <nav className="flex space-x-8 text-lg font-medium">
          <Link href="#" className="hover:text-laut-orange transition-colors">
            HOME
          </Link>
          <Link href="/community" className="hover:text-laut-orange transition-colors">
            COMMUNITY
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-8 py-16 md:py-24 lg:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none">
            LAÜT.<sup className="text-2xl align-super font-normal">TM</sup> {/* Added font-normal */}
          </h1>
          <p className="text-2xl md:text-3xl max-w-lg leading-relaxed">
            Laüt is a space for designers, developers, artists, thinkers and anyone curious enough to build stuff, break
            stuff, and figure it out together.
          </p>
          <Link href="/community" passHref>
            <Button className="bg-laut-orange text-white px-6 py-4 rounded-xl text-lg font-semibold hover:bg-laut-orange/90 transition-colors">
              JOIN COMMUNITY
            </Button>
          </Link>
        </div>
        <div className="flex justify-center md:justify-end mt-[-2rem]">
          {" "}
          {/* Added mt-[-2rem] */}
          <NextImage
            src="/images/desk-with-cat.png"
            width={600}
            height={600}
            alt="Desk with computer, coffee, and a cat"
            className="max-w-full h-auto"
          />
        </div>
      </main>

      {/* Leise Introduction Section */}
      <section className="bg-laut-light-grey rounded-3xl mx-auto max-w-6xl mt-48 mb-16 grid md:grid-cols-2 gap-8 items-center">
        <div className="flex justify-center md:justify-start self-end">
          <NextImage
            src="/images/abstract-robot-head.png"
            width={800}
            height={600}
            alt="Abstract robot graphic"
            className="w-full h-auto"
          />
        </div>
        <div className="space-y-4 text-center md:text-right p-8 md:p-12 lg:p-16">
          <h2 className="text-3xl font-semibold tracking-wide text-laut-dark-green text-right">INTRODUCING</h2>
          <h3 className="text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none text-leise-green text-right">
            LEISE
          </h3>
          <p className="text-base md:text-lg leading-relaxed text-laut-dark-green text-justify">
            Leise is the official and native bot of Laüt. Soft-spoken and observant, he quietly represents everything
            Laüt stands for - calm, intentional, and a little awkward in the best way. He doesn&apos;t say much. But
            he&apos;s always around.
          </p>
          <div className="flex justify-end">
            <Button className="bg-leise-button-bg text-white px-10 py-4 rounded-full text-xl font-normal hover:bg-leise-button-bg/90 transition-colors flex items-center gap-3">
              FOLLOW LEISE
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
