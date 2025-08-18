import Head from "next/head";
import LoginPage from "./login";

export default function Home() {
  return (
    <>
      <Head>
        <title>Test Level 2 FE</title>
      </Head>
      <main className="mt-5 mx-5">
        <h1 className="text-xl font-medium mb-4">TEST LEVEL 2 FE</h1>
        <h2 className="text-lg mb-4">Login Page</h2>
        <div className="mb-4">
          <LoginPage />
        </div>
      </main>
    </>
  );
}
