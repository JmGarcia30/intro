import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>- I am much more interested in the databases, authentication, and logic of how a website actually works. It seems to me that while the front-end is what everybody gets to see, the back-end is the "brain" of how the site actually does what it does.</p>
        <p>- I am very excited about Node.js and Next.js. Since I find the programming side of things appealing, I would like to become proficient in Node.js or Express to handle server-side rendering and API routing.</p>
        <p>- One specific feature I've always wondered how to build is real-time chat or notifications, like you see on social media. I’m curious about how the backend manages instant data updates between different users without them needing to refresh their browsers.</p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}