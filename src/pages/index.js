import Head from 'next/head';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Vision from '@/components/Vision';
import Actions from '@/components/Actions';
import Impact from '@/components/Impact';
import GetInvolved from '@/components/GetInvolved';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>TerraLife – Restore Life on Land | SDG 15</title>
        <meta name="description" content="Reforestation, soil regeneration, biodiversity corridors and community-led land restoration." />
      </Head>

      <div className="min-h-screen flex flex-col bg-terra-cream">
        <Header />

        <main className="flex-grow pt-16">
          <Hero />
          <Vision />
          <Actions />
          <Impact />
          <GetInvolved />
        </main>

        <Footer />
      </div>
    </>
  );
}