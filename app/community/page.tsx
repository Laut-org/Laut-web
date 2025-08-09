import Link from "next/link"
import { Button } from "@/components/ui/button"
import NextImage from "next/image"

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-white text-laut-dark-green">
      {/* Header - Reused from home page */}
      <header className="flex items-center justify-start px-8 py-6 gap-12">
        <div className="text-2xl font-bold tracking-tight">LAÜT.</div>
        <nav className="flex space-x-8 text-lg font-medium">
          <Link href="/" className="hover:text-laut-orange transition-colors">
            HOME
          </Link>
          <Link href="/community" className="hover:text-laut-orange transition-colors">
            COMMUNITY
          </Link>
        </nav>
      </header>

      {/* Join Discord Community Section */}
      <section className="bg-laut-light-grey rounded-3xl mx-auto max-w-7xl mt-8 mb-16 p-8 md:p-12 lg:p-16 flex flex-col items-center justify-center text-center">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full">
          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-4 md:flex-1 max-w-2xl w-full">
            <h2 className="tracking-tighter leading-none">
              <span className="text-4xl md:text-5xl lg:text-6xl font-normal">JOIN THE DISCORD</span>
              <br />
              <span className="text-5xl md:text-6xl lg:text-7xl font-extrabold">COMMUNITY</span>
            </h2>
            <Button className="bg-laut-orange text-white px-12 py-6 rounded-full text-3xl font-bold hover:bg-laut-orange/90 transition-colors flex items-center gap-4 min-w-[300px] border-4 border-white">
              <span className="flex items-center gap-2">LAÜT.<sup className="text-xl align-super font-normal">TM</sup></span>
            </Button>
          </div>
          <div className="flex justify-center md:justify-start md:flex-1">
            <NextImage
              src="/images/community-robot.png"
              width={250}
              height={250}
              alt="Abstract robot graphic"
              className="w-64 h-64 md:w-80 md:h-80"
            />
          </div>
        </div>
        <p className="text-lg md:text-xl leading-relaxed text-laut-dark-green mt-8 max-w-4xl w-full line-clamp-3">
          Laüt is just getting started. We&apos;re in the early stages, so you won&apos;t see a lot of content here yet. But that&apos;s exactly why this is the right time to jump in and start building with us today. The more we create together, the more this space grows into something real.
        </p>
      </section>

      {/* Main Content Sections */}
      <section className="container mx-auto px-8 mb-16 grid gap-16 mt-48">
        {/* What is this Place? */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h3 className="text-4xl font-extrabold text-laut-dark-green">What is this Place?</h3>
            <p className="text-xl leading-relaxed text-laut-dark-green">
              Laüt is a space for anyone who&apos;s into creating - designers, artists, developers, or just the curious.
              There&apos;s no set direction here. No step by step tutorials. No one telling you what to do or how to do
              it. You learn by trying, messing up, and figuring things out along the way.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <NextImage
              src="/images/what-is-this-place.png"
              width={400}
              height={400}
              alt="Illustration of people with question marks"
              className="w-full h-auto"
            />
          </div>
        </div>

        {/* What you can do here */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="flex justify-center md:justify-start">
            <NextImage
              src="/images/what-you-can-do-here.png"
              width={400}
              height={400}
              alt="Illustration of people interacting with puzzle pieces"
              className="w-full h-auto"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-4xl font-extrabold text-laut-dark-green">What you can do here</h3>
            <p className="text-xl leading-relaxed text-laut-dark-green">
              Share your work, get honest feedback, or just build something for Laüt if you feel like it. Want to
              redesign our website? Go ahead. Want to create something random just for fun? Do it. We&apos;re not here
              to control anything, we&apos;re here to support whatever you&apos;re building.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Text */}
      <section className="container mx-auto px-8 mb-16 text-center text-laut-dark-green max-w-3xl">
        <p className="text-lg leading-relaxed">
          If you&apos;re not ready to jump in, that&apos;s fine too. You can just hang around, watch, learn, or show up
          whenever it feels right. No expectations. No pressure. Laüt is always changing because it&apos;s built by the
          people in it. We just set the vibe. The rest is yours to create.
        </p>
      </section>
    </div>
  )
}
