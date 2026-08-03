import type { NextPage } from 'next';
import { Cards } from '../components/Cards';

const Home: NextPage = () => {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-river-600 via-river-700 to-slate-900 px-8 py-16 text-center text-white shadow-xl">
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Discover, collect, and sell NFTs
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-river-100">
          Open River is a simple marketplace for minting and trading NFTs on Sepolia.
        </p>
      </section>

      <section>
        <div className="mb-6">
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            All NFTs
          </h2>
        </div>
        <Cards />
      </section>
    </div>
  );
};

export default Home;
